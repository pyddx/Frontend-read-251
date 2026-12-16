import type { RouteObject } from "react-router";
import { DashboardPage } from "./page/DashboardPage";
import type { DashboardPageData } from "./page/DashboardPage";
import { GameRepository } from "../Game/repository/GameRepository";
import { PlatformRepository } from "../Game/repository/PlatformRepository";

const dashboardRoute: RouteObject = {
  path: "dashboard",
  loader: async (): Promise<DashboardPageData> => {
    // สร้าง repository ภายใน loader เพื่อแยกการดึงข้อมูลออกจาก UI
    const gameRepository: GameRepository = new GameRepository();
    const platformRepository: PlatformRepository = new PlatformRepository();
    // ดึง games และ platforms พร้อมกันก่อนส่งข้อมูลให้ DashboardPage
    const [games, platforms] = await Promise.all([
      gameRepository.findAll(),
      platformRepository.findAll(),
    ]);

    return { games, platforms };
  },
  Component: DashboardPage,
};

export { dashboardRoute };