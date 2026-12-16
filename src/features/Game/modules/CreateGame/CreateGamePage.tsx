import type { ReactElement } from "react";
import { Link, useLoaderData, useSubmit } from "react-router";
import { GameForm } from "../../components/GameForm";
import type { GameFormPage } from "../../libs/loader/game-loader.type";
import type { GameInput } from "../../../../shared/types/game.type";

function CreateGamePage(): ReactElement {
  // Form loader คืน platforms ให้ select แสดงตัวเลือก
  const { platforms } = useLoaderData<GameFormPage>();
  const submit = useSubmit();

  function submitGame(game: GameInput): void {
    // useSubmit ส่ง object ไป action ของ route ปัจจุบันด้วย POST
    submit(game, { method: "post" });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-surface/20 via-white to-primary/5 px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <Link className="text-sm text-secondary" to="/games">
          ← Back to games
        </Link>
        <section className="mt-4 rounded-lg border border-accent/30 bg-white p-4 shadow-sm">
          <h1 className="border-l-4 border-game-gold pl-3 text-3xl font-bold text-game-ink">Add a game</h1>
          <p className="mb-6 mt-1 text-secondary">
            Enter the game details below.
          </p>
          <GameForm
            platforms={platforms}
            onSubmit={submitGame}
            submitLabel="Add game"
          />
        </section>
      </div>
    </div>
  );
}

export { CreateGamePage };
