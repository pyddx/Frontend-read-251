import type { LoaderFunctionArgs } from "react-router";
import type { GameRepository } from "../../repository/GameRepository";
import type { PlatformRepository } from "../../repository/PlatformRepository";
import type { GameDetailPage, GameFormPage, GameListPage } from "./game-loader.type";
import type { Platform } from "../../../../shared/types/platform.type";
import { gameEntityMapper } from "../../utils/gameEntityMapper";
import type { GameEntity } from "../../../../shared/entities/Game";
import type { Game } from "../../../../shared/types/game.type";
import { ApiError } from "../../../../shared/utils/errors";

class GameLoader {
  private readonly gameRepository: GameRepository;
  private readonly platformRepository: PlatformRepository;

  constructor(gRepo: GameRepository, pRepo: PlatformRepository) {
    this.gameRepository = gRepo;
    this.platformRepository = pRepo;
  }

  private readFilterValues(parameter: string | null): Array<string> {
    const commaSeparatedValues: string = parameter ?? "";
    return commaSeparatedValues
      .split(",")
      .map((value: string): string => value.trim().toLowerCase())
      .filter((value: string): boolean => value.length > 0);
  }

  public async loadGameList(loaderFunctionArgs: LoaderFunctionArgs): Promise<GameListPage> {
    // signal ใช้ยกเลิก request เมื่อผู้ใช้เปลี่ยนหน้า/เปลี่ยน query params ระหว่างโหลด
    const signal: AbortSignal = loaderFunctionArgs.request.signal;
    // อ่าน status และ genre จาก URL เช่น /games?status=playing&genre=Action%20RPG
    const searchParams: URLSearchParams = new URL(loaderFunctionArgs.request.url).searchParams;
    const statuses: Array<string> = this.readFilterValues(searchParams.get("status"));
    const genres: Array<string> = this.readFilterValues(searchParams.get("genre"));

    // Promise.all ดึง games และ platforms พร้อมกัน ลดเวลารอจากการเรียกทีละ resource
    const [games, platforms]: [games: Array<Game>, platforms: Array<Platform>] = await Promise.all([
      this.gameRepository.findAll(signal),
      this.platformRepository.findAll(signal),
    ]);

    // Set ตัดค่าที่ซ้ำ เพื่อสร้างตัวเลือก filter จากข้อมูลทั้งหมดก่อนกรอง
    const genreList: Array<string> = Array.from(new Set<string>(games.map((game: Game): string => game.genre)));
    const statusList: Array<string> = Array.from(new Set<string>(games.map((game: Game): string => game.status)));

    // เกมต้องตรงกับ status และ genre ที่เลือก โดยแต่ละหมวดใช้ OR ภายในหมวด
    const filteredGames: Array<Game> = games.filter((game: Game): boolean => {
      const matchesStatus: boolean = statuses.length === 0 || statuses.includes(game.status.toLowerCase());
      const matchesGenre: boolean = genres.length === 0 || genres.includes(game.genre.toLowerCase());
      return matchesStatus && matchesGenre;
    });

    // Map ทำให้ค้น platform ด้วย id ได้เร็วและชัดเจนกว่าใช้ find ซ้ำหลายครั้ง
    const platformsById: Map<string, Platform> = new Map<string, Platform>();
    for (const platform of platforms) {
      platformsById.set(platform.id, platform);
    }

    // Mapper แปลง API shape ให้หน้าจออ่าน game.platform.name ได้โดยไม่ต้องรู้ platformId
    const gameEntities: Array<GameEntity> = filteredGames.map((game: Game): GameEntity => {
      const platform: Platform | undefined = platformsById.get(game.platformId);
      if (!platform) {
        throw new Error(`Platform ${game.platformId} not found for game ${game.id}`);
      }

      return gameEntityMapper(game, platform);
    });

    return { platforms, games: gameEntities, genres: genreList, statuses: statusList };
  }

  public async loadGameDetail(loaderFunctionArgs: LoaderFunctionArgs): Promise<GameDetailPage> {
    const signal: AbortSignal = loaderFunctionArgs.request.signal;

    // หากไม่มีจะเป็น "undefined" ซึ่งจะค้นได้ 404 ดังนั้นอาจได้รับ exception ApiError
    // params.id มาจาก route :id เช่น /games/elden-ring
    const id: string = String(loaderFunctionArgs.params.id);

    const game: Game | null = await this.gameRepository.findById(id, signal);
    if (!game) {
      throw new ApiError(`Empty API response for game ${id}`, "INVALID_RESPONSE", 500);
    }
    const platform: Platform | null = await this.platformRepository.findById(game.platformId, signal);
    if (!platform) {
      throw new ApiError(`Empty API response for platform ${game.platformId}`, "INVALID_RESPONSE", 500);
    }

    return {
      game: gameEntityMapper(game, platform)
    }

  }

  public async loadGameForm(loaderFunctionArgs: LoaderFunctionArgs): Promise<GameFormPage> {
    const signal: AbortSignal = loaderFunctionArgs.request.signal;
    // Promise นี้จะใช้ทั้งหน้า create และ edit จึงสร้างไว้ก่อน
    const platformsPromise: Promise<Array<Platform>> = this.platformRepository.findAll(signal);

    // หน้า create ไม่มี params.id จึงคืน platform อย่างเดียว
    if (!loaderFunctionArgs.params.id) {
      return { platforms: await platformsPromise };
    }

    // หน้า edit ต้องดึงข้อมูลเกมเดิมและ platform พร้อมกัน
    const [gameDetail, platforms]: [GameDetailPage, Array<Platform>] = await Promise.all([
      this.loadGameDetail(loaderFunctionArgs),
      platformsPromise,
    ]);

    return { platforms, game: gameDetail.game };
  }
}

export { GameLoader };
