class ApiError extends Error {
  private readonly code: string;
  private readonly httpStatusCode: number;
  constructor(message: string, code: string, httpStatusCode: number) {
    super(message)
    this.code = code;
    this.httpStatusCode = httpStatusCode;
  }

  public getCode(): string {
    return this.code;
  }

  public getMessage(): string {
    return this.message;
  }

  public getHttpStatusCode(): number {
    return this.httpStatusCode;
  }
}

export { ApiError };
