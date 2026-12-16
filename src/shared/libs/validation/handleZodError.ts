import type { ZodError } from "zod";
import { ValidationError } from "../../utils/errors";

function handleZodError(message: string | null = null, zodError: ZodError): ValidationError {
  const validateionErrorMessage: string = message ? message : "validation error";
  const validationError: ValidationError = new ValidationError(validateionErrorMessage);
  // แปลง Zod issue แต่ละตัวให้เป็น field error ที่หน้าจอค้นด้วยชื่อ field
  zodError.issues.forEach(e => {
    validationError.add(String(e.path[0]), e.message);
  });

  return validationError;

}

export { handleZodError };
