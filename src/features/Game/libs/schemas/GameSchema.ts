import { z } from "zod";
import type { Game } from "../../../../shared/types/game.type";

export const GameSchema = z.object({
  // Zod เป็น source ของ validation และใช้ satisfies ตรวจว่าผลลัพธ์ตรง Game type
  id: z.string().min(1),
  title: z.string().trim().min(1),
  platformId: z.string().min(1),
  genre: z.string().trim().min(1),
  status: z.string().trim().min(1),
  price: z.coerce.number().nonnegative().min(1),
  hoursPlayed: z.coerce.number().nonnegative().min(0.1),
  purchaseDate: z.iso.date(),
  startDate: z.iso.date().nullable(),
  finishDate: z.iso.date().nullable(),
  rating: z.coerce.number().min(1).max(5).nullable().default(null),
  note: z.string().trim().min(1),
  imageUrl: z.httpUrl(),
}) satisfies z.ZodType<Game>;

export const GameInputSchema = GameSchema.omit({ id: true });
