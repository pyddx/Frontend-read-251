import type { ReactElement } from "react";
import { Form, Link, useLoaderData } from "react-router";
import type { GameDetailPage as GameDetailPageType } from "../../libs/loader/game-loader.type";

function GameDetailPage(): ReactElement {
  // Detail loader คืน { game } ให้หน้าอ่านโดยไม่ต้อง fetch ซ้ำ
  const { game } = useLoaderData<GameDetailPageType>();

  return (
    <div className="min-h-screen bg-gradient-to-b from-surface/20 via-white to-primary/5 px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <Link className="text-sm text-secondary" to="/games">
          ← Back to games
        </Link>

        <article className="mt-4 rounded-lg border border-accent/30 bg-white p-4 shadow-sm">
          <div className="grid gap-6 md:grid-cols-[220px_1fr]">
            {game.imageUrl ? (
              <img
                alt={game.title}
                className="h-72 w-full rounded object-cover"
                src={game.imageUrl}
              />
            ) : (
              <div className="flex h-72 items-center justify-center rounded bg-surface text-primary">
                No image
              </div>
            )}

            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h1 className="text-3xl font-bold text-primary">{game.title}</h1>
                  <p className="mt-1 text-secondary">{game.platform.name}</p>
                </div>
                <div className="flex gap-2">
                  <Link
                    className="rounded bg-game-gold px-4 py-2 text-sm font-semibold text-game-ink transition hover:bg-game-gold/80"
                    to={`/games/${game.id}/edit`}
                  >
                    Edit game
                  </Link>
                  <Form
                    // action route /games/:id/delete จะรับ DELETE request
                    action={`/games/${game.id}/delete`}
                    method="delete"
                    // ยืนยันก่อนลบ และ cancel จะหยุดการ submit
                    onSubmit={(event) => {
                      if (!window.confirm(`Delete "${game.title}"?`)) {
                        event.preventDefault();
                      }
                    }}
                  >
                    <button
                      className="rounded bg-red-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
                      type="submit"
                    >
                      Delete game
                    </button>
                  </Form>
                </div>
              </div>


              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded border border-accent/30 px-2 py-1 text-xs">
                  {game.genre}
                </span>
                <span className="rounded border border-primary/30 bg-primary/10 px-2 py-1 text-xs text-primary">
                  {game.status}
                </span>
              </div>

              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-secondary">Price</dt>
                  <dd className="font-semibold text-primary">{game.price} THB</dd>
                </div>
                <div>
                  <dt className="text-sm text-secondary">Hours played</dt>
                  <dd className="font-semibold text-primary">{game.hoursPlayed}</dd>
                </div>
                <div>
                  <dt className="text-sm text-secondary">Rating</dt>
                  <dd className="font-semibold text-primary">
                    {game.rating ?? "Not rated"}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-secondary">Purchase date</dt>
                  <dd className="font-semibold text-primary">
                    {game.purchaseDate}
                  </dd>
                </div>
              </dl>

              {game.note ? (
                <div className="mt-6">
                  <h2 className="font-semibold text-primary">Note</h2>
                  <p className="mt-1 text-secondary">{game.note}</p>
                </div>
              ) : null}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export { GameDetailPage };
