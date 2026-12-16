import type { GameEntity } from "../../../shared/entities/Game";
import type { Game } from "../../../shared/types/game.type";
import type { Platform } from "../../../shared/types/platform.type";

function gameEntityMapper(game: Game, platform: Platform): GameEntity {
  // API คืน platformId แต่หน้าจอต้องใช้ object platform จึงรวมข้อมูลตรงนี้
  return {
    id: game.id,
    title: game.title,
    platform,
    genre: game.genre,
    status: game.status,
    price: game.price,
    hoursPlayed: game.hoursPlayed,
    purchaseDate: game.purchaseDate,
    startDate: game.startDate,
    finishDate: game.finishDate,
    rating: game.rating,
    note: game.note,
    imageUrl: game.imageUrl,
  };
}

export { gameEntityMapper };
