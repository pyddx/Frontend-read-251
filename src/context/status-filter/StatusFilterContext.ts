import { createContext } from "react";

interface StatusFilterContextValue {
  selectedStatus: string;
  selectedGenre: string;
  setStatus: (status: string) => void;
  setGenre: (genre: string) => void;
}

const defaultStatusFilter: StatusFilterContextValue = {
  // ค่า default ใช้เมื่อ component อ่าน context นอก Provider
  selectedStatus: "all",
  selectedGenre: "all",
  setStatus: (): void => undefined,
  setGenre: (): void => undefined,
};

const StatusFilterContext =
  // createContext ทำให้ component ต่างชั้นแชร์ค่าโดยไม่ส่ง prop ผ่านทุกระดับ
  createContext<StatusFilterContextValue>(defaultStatusFilter);

export { StatusFilterContext };
export type { StatusFilterContextValue };
