import type { Platform } from "../../../shared/types/platform.type";
import { ApiRepository } from "../../../shared/utils/apis";

class PlatformRepository extends ApiRepository<Platform, string>{
  constructor() {
    // Platform repository ใช้ API method เดิม แต่ endpoint ต่างกัน
    super("/platforms");
  }
}

export { PlatformRepository };
