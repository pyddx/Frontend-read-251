import type { GameEntity } from "../../../../shared/entities/Game";
import type { Platform } from "../../../../shared/types/platform.type";

interface GameListPage {
  platforms: Array<Platform>,
  games: Array<GameEntity>,
  genres: Array<string>,
  statuses: Array<string>
}

interface GameDetailPage {
  game: GameEntity
}

interface GameFormPage {
  platforms: Array<Platform>,
  game?: GameEntity
}

export type { GameListPage, GameDetailPage, GameFormPage };
