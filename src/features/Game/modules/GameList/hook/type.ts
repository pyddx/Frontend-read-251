import type { GameListPage } from "../../../libs/loader/game-loader.type";

interface GameListPageHook {
  gameListPage: GameListPage,
  selectedGenres: Array<string>,
  selectedStatuses: Array<string>,
  updateFilter: (field: "genre" | "status", value: string | null) => void
}

export type { GameListPageHook };
