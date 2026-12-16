import { Api } from "./Api";

// ถ้าไม่ใส่ extends object จะไม่สามารถใช้ object method ได้., เราต้องใส่เพราะว่าเพื่อให้ typescript มั่นใจว่านี่คือ object type ไม่ใช่ primitive data type อันอื่น
abstract class ApiRepository<T extends object, ID> {

  private readonly endpoint: string;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }

  public async findAll(signal?: AbortSignal): Promise<Array<T>> {
    // Repository ซ่อน endpoint และเมธอด HTTP จาก Loader/Action
    return Api.get<Array<T>>(this.endpoint, signal);
  }

  public async findById(id: ID, signal?: AbortSignal): Promise<T | null> {
    // API คืน object; ตรวจ entries เพื่อป้องกันค่าที่ว่าง
    const result = await Api.get<T>(`${this.endpoint}/${id}`, signal);
    return Object.entries(result).length > 0 ? result : null;
  }

  public async create<TInput>(data: TInput, signal?: AbortSignal): Promise<T> {
    // generic TInput ให้ repository รับข้อมูลที่ action parse แล้ว
    return await Api.post<TInput, T>(this.endpoint, data, signal) satisfies T;
  }

  public async update<TInput>(id: ID, data: TInput, signal?: AbortSignal): Promise<T> {
    return await Api.put<TInput, T>(`${this.endpoint}/${id}`, data, signal) satisfies T;
  }

  public async remove(id: ID, signal?: AbortSignal): Promise<void> {
    await Api.remove(`${this.endpoint}/${id}`, signal);
  }
}
export { ApiRepository };
