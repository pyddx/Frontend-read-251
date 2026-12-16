import type { Platform } from "../types/platform.type";

interface GameEntity {
  id: string;
  title: string;
  platform: Platform
  genre: string;
  status: string;
  price: number;
  hoursPlayed: number;
  purchaseDate: string; // ISO format: YYYY-MM-DD
  startDate: string | null;
  finishDate: string | null;
  rating: number | null; // e.g., 1 to 5
  note: string;
  imageUrl: string;
}

export type { GameEntity };
