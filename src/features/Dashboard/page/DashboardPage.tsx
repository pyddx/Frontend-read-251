import type { ReactElement } from "react";
import { useLoaderData } from "react-router";
import type { Game } from "../../../shared/types/game.type";
import type { Platform } from "../../../shared/types/platform.type";

interface DashboardPageData {
  games: Array<Game>;
  platforms: Array<Platform>;
}

function DashboardPage(): ReactElement {
  // loader ส่งข้อมูลทั้งหมดให้ useLoaderData โดยไม่ต้อง fetch ใน component
  const { games, platforms } = useLoaderData<DashboardPageData>();
  // Map ช่วยแปลง platformId เป็นชื่อ platform เพื่อแสดงบน card
  const platformNames: Map<string, string> = new Map(
    platforms.map((platform: Platform): [string, string] => [
      platform.id,
      platform.name,
    ]),
  );

  const statusCounts: Map<string, number> = new Map();
  let totalHours: number = 0;
  let totalSpent: number = 0;

  for (const game of games) {
    // นับจำนวนแต่ละ status และรวมค่าตัวเลขจากข้อมูลเกม
    statusCounts.set(game.status, (statusCounts.get(game.status) ?? 0) + 1);
    totalHours += game.hoursPlayed;
    totalSpent += game.price;
  }

  const summaryItems: Array<{ label: string; value: number }> = [
    { label: "All games", value: games.length },
    { label: "Playing", value: statusCounts.get("playing") ?? 0 },
    { label: "Completed", value: statusCounts.get("completed") ?? 0 },
    { label: "Backlog", value: statusCounts.get("backlog") ?? 0 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-surface/20 via-white to-primary/5 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 border-l-4 border-game-gold pl-4">
          <h1 className="text-3xl font-bold text-game-ink">Dashboard</h1>
          <p className="mt-1 text-secondary">
            Overview of your game backlog.
          </p>
        </header>

        <section
          aria-label="Game summary"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {summaryItems.map(
            (item: { label: string; value: number }): ReactElement => (
              <article
                key={item.label}
                className="rounded-lg border border-accent/30 bg-white p-4 shadow-sm"
              >
                <p className="text-sm text-secondary">{item.label}</p>
                <p className="mt-2 text-3xl font-bold text-primary">
                  {item.value}
                </p>
              </article>
            ),
          )}
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          <article className="rounded-lg border border-accent/30 bg-white p-4 shadow-sm">
            <p className="text-sm text-secondary">Hours played</p>
            <p className="mt-2 text-2xl font-bold text-primary">
              {totalHours.toFixed(1)} h
            </p>
          </article>
          <article className="rounded-lg border border-accent/30 bg-white p-4 shadow-sm">
            <p className="text-sm text-secondary">Total spent</p>
            <p className="mt-2 text-2xl font-bold text-primary">
              {totalSpent.toLocaleString()} THB
            </p>
          </article>
          <article className="rounded-lg border border-accent/30 bg-white p-4 shadow-sm">
            <p className="text-sm text-secondary">Platforms</p>
            <p className="mt-2 text-2xl font-bold text-primary">
              {platforms.length}
            </p>
          </article>
        </section>

        <section className="mt-6">
          <h2 className="mb-4 text-xl font-semibold text-primary">
            Recent games
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {games.slice(0, 6).map(
              (game: Game): ReactElement => (
                <article
                  key={game.id}
                  className="rounded-lg border border-accent/30 bg-white p-4 shadow-sm"
                >
                  {game.imageUrl ? (
                    <img
                      alt={game.title}
                      className="mb-3 h-40 w-full rounded object-cover"
                      src={game.imageUrl}
                    />
                  ) : null}
                  <h3 className="font-semibold text-primary">{game.title}</h3>
                  <p className="mt-1 text-sm text-secondary">
                    {platformNames.get(game.platformId) ?? game.platformId}
                  </p>
                  <span className="mt-3 inline-block rounded border border-primary/30 bg-primary/10 px-2 py-1 text-xs text-primary">
                    {game.status}
                  </span>
                </article>
              ),
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export { DashboardPage };
export type { DashboardPageData };