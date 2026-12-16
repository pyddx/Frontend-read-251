import type { ReactElement } from "react";
import { Link } from "react-router";
import type { GameEntity } from "../../../../shared/entities/Game";
import { FilterList } from "./components/FilterList";
import type { GameListPage as GameListPageType} from "../../libs/loader/game-loader.type";
import { useGameListPage } from "./hook/useGameListPage";
import type { GameListPageHook } from "./hook/type";

function GameListPage(): ReactElement {
  // Hook รวม loader data กับ URL filter ให้หน้าอ่านเป็นข้อมูลเดียว
  const gameListPageHook: GameListPageHook = useGameListPage();
  const gameListPageData: GameListPageType = gameListPageHook.gameListPage;

  return (
    <div className="min-h-screen bg-gradient-to-b from-surface/20 via-white to-primary/5 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 border-l-4 border-game-gold pl-4">
          <h1 className="text-3xl font-bold text-game-ink">Game Backlog</h1>
          <p className="mt-1 text-secondary">
            Filter games by genre or status.
          </p>
        </header>

        <div className="grid gap-6">
          <section className="rounded-lg border border-accent/30 bg-white p-4 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-primary">Filters</h2>
            <div className="grid gap-5 md:grid-cols-2">
              <FilterList
                title="Genre"
                field="genre"
                options={gameListPageData.genres}
                selectedValues={gameListPageHook.selectedGenres}
                onSelect={gameListPageHook.updateFilter}
              />

              <FilterList
                title="Status"
                field="status"
                options={gameListPageData.statuses}
                selectedValues={gameListPageHook.selectedStatuses}
                onSelect={gameListPageHook.updateFilter}
              />

            </div>
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-primary">Games</h2>
              <span className="text-sm text-secondary">
                {gameListPageData.games.length} result
                {gameListPageData.games.length === 1 ? "" : "s"}
              </span>
            </div>

            {gameListPageData.games.length === 0 ? (
              <div className="rounded border border-accent/30 bg-white p-4 text-center text-secondary">
                No games match these filters.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {/* Loader ส่ง games ที่กรองแล้ว หน้าแสดงผลตาม array นี้ */}
                {gameListPageData.games.map(
                  (game: GameEntity): ReactElement => (
                    // Link ไป detail โดยใช้ id ของเกมเป็นส่วนของ URL
                    <Link key={game.id} to={`/games/${game.id}`}>
                      <div className="h-full rounded-lg border border-accent/30 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-game-gold hover:shadow-md">
                        {game.imageUrl ? (
                          <img
                            alt={game.title}
                            className="mb-3 h-40 w-full rounded object-cover"
                            src={game.imageUrl}
                          />
                        ) : (
                          <div className="mb-3 flex h-40 items-center justify-center rounded bg-surface text-primary">
                            No image
                          </div>
                        )}
                        <h3 className="text-lg font-semibold text-primary">
                          {game.title}
                        </h3>
                        <p className="mt-1 text-sm text-secondary">
                          {game.platform.name}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="rounded border border-accent/30 px-2 py-1 text-xs">
                            {game.genre}
                          </span>
                          <span className="rounded border border-primary/30 bg-primary/10 px-2 py-1 text-xs text-primary">
                            {game.status}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ),
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export { GameListPage };
