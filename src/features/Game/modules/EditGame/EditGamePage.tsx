import type { ReactElement } from "react";
import { Link, useLoaderData, useSubmit } from "react-router";
import { GameForm } from "../../components/GameForm";
import type { GameFormPage } from "../../libs/loader/game-loader.type";
import type { GameInput } from "../../../../shared/types/game.type";

function EditGamePage(): ReactElement {
  // edit loader คืนทั้ง platforms และ game เดิม
  const { platforms, game } = useLoaderData<GameFormPage>();
  const submit = useSubmit();

  if (!game) {
    return <p>Game not found.</p>;
  }

  const initialValues: GameInput = {
    // แปลง GameEntity กลับเป็น GameInput เพราะฟอร์มไม่ต้องใช้ id
    title: game.title,
    platformId: game.platform.id,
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

  function submitGame(gameInput: GameInput): void {
    // PUT ส่งข้อมูลแก้ไขไป action updateGame ของ route
    submit(gameInput, { method: "put" });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-surface/20 via-white to-primary/5 px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <Link className="text-sm text-secondary" to={`/games/${game.id}`}>
          ← Back to game
        </Link>
        <section className="mt-4 rounded-lg border border-accent/30 bg-white p-4 shadow-sm">
          <h1 className="border-l-4 border-game-gold pl-3 text-3xl font-bold text-game-ink">Edit game</h1>
          <p className="mb-6 mt-1 text-secondary">
            Update the game details below.
          </p>
          <GameForm
            initialValues={initialValues}
            platforms={platforms}
            onSubmit={submitGame}
            submitLabel="Save changes"
          />
        </section>
      </div>
    </div>
  );
}

export { EditGamePage };
