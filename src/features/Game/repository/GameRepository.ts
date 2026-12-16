import type { Game } from "../../../shared/types/game.type";
import { ApiRepository } from "../../../shared/utils/apis";

class GameRepository extends ApiRepository<Game, string> {
  constructor() {
    // ระบุ resource ที่ repository นี้ดูแล
    super("/games");
  }
}

export { GameRepository };
