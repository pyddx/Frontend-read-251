import { env } from "../../configs/env";
import { ApiError } from "../errors";

class Api {
  private static async request(endpoint: string, options: RequestInit): Promise<Response> {
    // ทุก request จะต่อ base URL จาก env กับ endpoint เช่น /games
    const response: Response = await fetch(`${env.VITE_API_BASE_URL}${endpoint}`, options);

    // fetch ไม่ throw เมื่อ server คืน 404/500 จึงต้องเช็ก response.ok เอง
    if (!response.ok) {
      const { status, statusText } = response;
      const message = statusText || `Request failed with HTTP status ${status}`;

      throw new ApiError(message, `HTTP_${status}`, status);
    }

    return response;
  }

  // เพราะว่าตัว post, put มันใช้ shape เหมือน ๆ กัน เลยยทำ write เป็นตัวกลางให้ 2 ตัวนั้น (post, put) เรียกใช้
  private static async write<TRequest, TResponse>(
    endpoint: string,
    method: "POST" | "PUT",
    data: TRequest,
    signal?: AbortSignal,
  ): Promise<TResponse> {
    // POST/PUT ใช้รูปแบบ request เดียวกัน ต่างกันแค่ method
    const response = await this.request(endpoint, {
      method,
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
      signal,
    });

    return response.json() as Promise<TResponse>;
  }

  public static async get<T>(endpoint: string, signal?: AbortSignal): Promise<T> {
    // signal ส่งต่อให้ fetch เพื่อยกเลิก request ได้
    const response = await this.request(endpoint, { method: "GET", signal });
    return response.json() as Promise<T>;
  }

  public static post<TRequest, TResponse>(endpoint: string, data: TRequest, signal?: AbortSignal): Promise<TResponse> {
    return this.write<TRequest, TResponse>(endpoint, "POST", data, signal);
  }

  public static put<TRequest, TResponse>(endpoint: string, data: TRequest, signal?: AbortSignal): Promise<TResponse> {
    return this.write<TRequest, TResponse>(endpoint, "PUT", data, signal);
  }

  public static async remove(endpoint: string, signal?: AbortSignal): Promise<void> {
    // DELETE ไม่ต้องอ่าน JSON กลับ จึงรอเพียง response ที่สำเร็จ
    await this.request(endpoint, { method: "DELETE", signal });
  }
}

export { Api };
