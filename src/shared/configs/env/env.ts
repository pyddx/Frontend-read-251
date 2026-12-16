import type { EnvConfig } from "./env.type";

const env: EnvConfig = {
  VITE_API_BASE_URL: String(import.meta.env.VITE_API_BASE_URL)
}

export { env };
