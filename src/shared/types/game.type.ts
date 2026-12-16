interface Game {
  id: string;
  title: string;
  platformId: string;
  genre: string;
  status: string;
  price: number;
  hoursPlayed: number;
  purchaseDate: string; // ISO format: YYYY-MM-DD เช่น 2026-05-14
  startDate: string | null;
  finishDate: string | null;
  rating: number | null; // e.g., 1 to 5
  note: string;
  imageUrl: string; // http url
}

type GameInput = Omit<Game, "id">;

export type {Game, GameInput}
