import {  type ReactElement } from "react";
import type { GameInput } from "../../../shared/types/game.type";
import type { Platform } from "../../../shared/types/platform.type";
import { Form, useActionData } from "react-router";
import type { ValidationError } from "../../../shared/utils/errors";

interface GameFormProps {
  platforms: Array<Platform>;
  initialValues?: GameInput;
  onSubmit: (game: GameInput) => void | Promise<void>;
  submitLabel?: string;
}

interface FieldControlProps {
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  className: string;
}

function GameForm({
  platforms,
  initialValues,
  submitLabel = "Save game",
}: GameFormProps): ReactElement {
  // action จะคืน ValidationError หลัง submit ไม่ผ่าน schema
  const validationError: ValidationError | undefined = useActionData<ValidationError>();

  function getFieldError(fieldName: string): string | undefined {
    return validationError
      ?.getFieldByName(fieldName)
      ?.getErrorMessage();
  }

  function getFieldControlProps(
    fieldName: string,
    inputId: string,
  ): FieldControlProps {
    // ถ้า field นี้มี error ให้ขอบแดงและเชื่อมข้อความด้วย aria-describedby
    const errorMessage: string | undefined = getFieldError(fieldName);
    const baseClassName: string =
      "w-full rounded border bg-white px-3 py-2 text-primary outline-none transition focus:ring-2";

    return {
      "aria-describedby": errorMessage ? `${inputId}-error` : undefined,
      "aria-invalid": errorMessage ? true : undefined,
      className: errorMessage
        ? `${baseClassName} border-red-500 focus:border-red-500 focus:ring-red-200`
        : `${baseClassName} border-accent/40 focus:border-game-gold focus:ring-game-gold/30`,
    };
  }

  function renderFieldError(
    fieldName: string,
    inputId: string,
  ): ReactElement | null {
    // role="alert" ให้ screen reader อ่าน error ขณะปรากฏ
    const errorMessage: string | undefined = getFieldError(fieldName);

    return errorMessage ? (
      <p
        className="text-sm text-red-600"
        id={`${inputId}-error`}
        role="alert"
      >
        {errorMessage}
      </p>
    ) : null;
  }

  return (
    // noValidate ปิด browser validation เพื่อให้ Zod + ValidationError เป็นผู้ตัดสิน
    <Form className="grid gap-4 md:grid-cols-2" noValidate method="post">
      <div className="flex flex-col gap-1">
        <label className="font-medium text-primary" htmlFor="game-title">Title</label>
        <input
          {...getFieldControlProps("title", "game-title")}
          id="game-title"
          name="title"
          defaultValue={initialValues?.title}
          required
        />
        {renderFieldError("title", "game-title")}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-medium text-primary" htmlFor="game-platform">Platform</label>
        <select
          {...getFieldControlProps("platformId", "game-platform")}
          id="game-platform"
          name="platformId"
          defaultValue={initialValues?.platformId}
          required
        >
          <option value="">Select a platform</option>
          {platforms.map((platform: Platform): ReactElement => (
            <option key={platform.id} value={platform.id}>
              {platform.name}
            </option>
          ))}
        </select>
        {renderFieldError("platformId", "game-platform")}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-medium text-primary" htmlFor="game-genre">Genre</label>
        <input
          {...getFieldControlProps("genre", "game-genre")}
          id="game-genre"
          name="genre"
          defaultValue={initialValues?.genre}
          required
        />
        {renderFieldError("genre", "game-genre")}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-medium text-primary" htmlFor="game-status">Status</label>
        <select
          {...getFieldControlProps("status", "game-status")}
          id="game-status"
          name="status"
          defaultValue={initialValues?.status}
          required
        >
          <option value="backlog">Backlog</option>
          <option value="playing">Playing</option>
          <option value="completed">Completed</option>
          <option value="dropped">Dropped</option>
        </select>
        {renderFieldError("status", "game-status")}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-medium text-primary" htmlFor="game-price">Price</label>
        <input
          {...getFieldControlProps("price", "game-price")}
          id="game-price"
          min="1"
          name="price"
          defaultValue={initialValues?.price}
          required
          step="0.01"
          type="number"
        />
        {renderFieldError("price", "game-price")}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-medium text-primary" htmlFor="game-hours-played">Hours played</label>
        <input
          {...getFieldControlProps("hoursPlayed", "game-hours-played")}
          id="game-hours-played"
          min="0"
          name="hoursPlayed"
          defaultValue={initialValues?.hoursPlayed}
          required
          step="0.1"
          type="number"
        />
        {renderFieldError("hoursPlayed", "game-hours-played")}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-medium text-primary" htmlFor="game-purchase-date">Purchase date</label>
        <input
          {...getFieldControlProps("purchaseDate", "game-purchase-date")}
          id="game-purchase-date"
          name="purchaseDate"
          defaultValue={initialValues?.purchaseDate}
          required
          type="date"
        />
        {renderFieldError("purchaseDate", "game-purchase-date")}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-medium text-primary" htmlFor="game-start-date">Start date</label>
        <input
          {...getFieldControlProps("startDate", "game-start-date")}
          id="game-start-date"
          name="startDate"
          defaultValue={initialValues?.startDate ?? ""}
          type="date"
        />
        {renderFieldError("startDate", "game-start-date")}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-medium text-primary" htmlFor="game-finish-date">Finish date</label>
        <input
          {...getFieldControlProps("finishDate", "game-finish-date")}
          id="game-finish-date"
          name="finishDate"
          defaultValue={initialValues?.finishDate ?? ""}
          type="date"
        />
        {renderFieldError("finishDate", "game-finish-date")}
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-medium text-primary" htmlFor="game-rating">Rating</label>
        <input
          {...getFieldControlProps("rating", "game-rating")}
          id="game-rating"
          max="5"
          min="1"
          name="rating"
          defaultValue={initialValues?.rating ?? ""}
          step="1"
          type="number"
        />
        {renderFieldError("rating", "game-rating")}
      </div>

      <div className="flex flex-col gap-1 md:col-span-2">
        <label className="font-medium text-primary" htmlFor="game-note">Note</label>
        <textarea
          {...getFieldControlProps("note", "game-note")}
          id="game-note"
          name="note"
          defaultValue={initialValues?.note ?? ""}
        />
        {renderFieldError("note", "game-note")}
      </div>

      <div className="flex flex-col gap-1 md:col-span-2">
        <label className="font-medium text-primary" htmlFor="game-image-url">Image URL</label>
        <input
          {...getFieldControlProps("imageUrl", "game-image-url")}
          id="game-image-url"
          name="imageUrl"
          defaultValue={initialValues?.imageUrl ?? ""}
        />
        {renderFieldError("imageUrl", "game-image-url")}
      </div>

      <button
        className="w-fit rounded bg-game-gold px-5 py-2 font-semibold text-game-ink transition hover:bg-game-gold/80 md:col-span-2"
        type="submit"
      >
        {submitLabel}
      </button>
    </Form>
  );
}

export { GameForm };
export type { GameFormProps };
