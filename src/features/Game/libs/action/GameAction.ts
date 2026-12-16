import { redirect, type ActionFunctionArgs } from "react-router";
import type { GameRepository } from "../../repository/GameRepository";
import type { GameInput } from "../../../../shared/types/game.type";
import { GameInputSchema, GameSchema } from "../schemas/GameSchema";
import type { ValidationError } from "../../../../shared/utils/errors";
import { ZodError } from "zod";
import { handleZodError } from "../../../../shared/libs/validation/handleZodError";


class GameAction {
  private readonly gameRepository: GameRepository;
  constructor(gRepo: GameRepository) {
    this.gameRepository = gRepo;
  }

  private readGameObject(formData: FormData): Record<keyof GameInput, FormDataEntryValue | null> {
    // ช่อง optional ที่ผู้ใช้ไม่กรอกจะเป็น "" แต่ schema ต้องการ null
    function readOptionalField(fieldName: string): FormDataEntryValue | null {
      const value: FormDataEntryValue | null = formData.get(fieldName);
      return value === "" ? null : value;
    }

    return {
      title: formData.get("title"),
      platformId: formData.get("platformId"),
      genre: formData.get("genre"),
      status: formData.get("status"),
      price: formData.get("price"),
      hoursPlayed: formData.get("hoursPlayed"),
      purchaseDate: formData.get("purchaseDate"),
      startDate: readOptionalField("startDate"),
      finishDate: readOptionalField("finishDate"),
      rating: readOptionalField("rating"),
      note: formData.get("note"),
      imageUrl: formData.get("imageUrl"),
    };
  }

  public async createGame(actionFunctionArgs: ActionFunctionArgs): Promise<Response | ValidationError> {
    try {
      // FormData ได้ข้อมูลตาม name ของ input ใน GameForm
      const formData = await actionFunctionArgs.request.formData();
      // parse จะตรวจข้อมูลและแปลง string เป็น number/date shape ตาม schema
      const gameInput: GameInput = GameInputSchema.parse(this.readGameObject(formData));
      await this.gameRepository.create(gameInput, actionFunctionArgs.request.signal);
      return redirect("/games");
    } catch (error: unknown) {
      // ZodError แปลงเป็น ValidationError เพื่อให้ฟอร์มหา error ตาม field ได้
      if (error instanceof ZodError) {
        return handleZodError("game input is not valid", error);
      }
      throw error;
    }
  }

  public async updateGame(actionFunctionArgs: ActionFunctionArgs): Promise<Response | ValidationError> {
    try {
      // id มาจาก route /games/:id/edit
      const id: string = String(actionFunctionArgs.params.id);

      const formData = await actionFunctionArgs.request.formData();
      const gameInput: GameInput = GameInputSchema.parse(this.readGameObject(formData));

      await this.gameRepository.update(id, gameInput, actionFunctionArgs.request.signal);
      return redirect("/games");
    } catch (error: unknown) {
      if (error instanceof ZodError) {
        return handleZodError("game input is not valid", error);
      }
      throw error;
    }
  }

  public async deleteGame(actionFunctionArgs: ActionFunctionArgs): Promise<Response | ValidationError> {
    try {
      // pick({ id: true }) ตรวจเฉพาะ id โดยไม่ต้องใช้ข้อมูลเกมทั้งก้อน
      const id: string = GameSchema.pick({ id: true }).parse(actionFunctionArgs.params).id;
      await this.gameRepository.remove(id, actionFunctionArgs.request.signal);
      return redirect("/games");
    } catch (error: unknown) {
      if (error instanceof ZodError) {
        return handleZodError("game id is not valid", error);
      }
      throw error;
    }
  }

}

export { GameAction };
