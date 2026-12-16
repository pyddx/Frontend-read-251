class FieldError {
  private readonly fieldName: string;
  private readonly errorMessage: string;

  constructor(fieldName: string, errorMessage: string) {
    this.fieldName = fieldName;
    this.errorMessage = errorMessage;
  }

  public getFieldName(): string {
    return this.fieldName;
  }

  public getErrorMessage(): string {
    return this.errorMessage;
  }
}


class ValidationError extends Error {
  private readonly fieldErrors: Array<FieldError> = [];

  constructor(message: string) {
    super(message);
  }

  public add(fieldName: string, errorMessage: string): FieldError {
    // เก็บ error แบบราย field เพื่อให้ GameForm แสดงใต้ input ที่ตรงกัน
    const newFieldError: FieldError = new FieldError(fieldName, errorMessage);
    this.fieldErrors.push(newFieldError);
    return newFieldError;
  }

  public getMessage() {
    return this.message;
  }

  public getFieldErrors(): Array<FieldError> {
    return this.fieldErrors;
  }

  public getFieldByName(fieldName: string): FieldError | null {
    // ใช้ find เพื่อคืน error ของ field เดียวโดยไม่ต้องอ่าน array ทั้งหมดในหน้า
    const actualFieldError: FieldError | undefined = this.getFieldErrors().find(fieldError => fieldError.getFieldName() === fieldName);
    return actualFieldError ? actualFieldError : null;
  }

}

export { ValidationError };
