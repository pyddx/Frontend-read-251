import type { RouteObject } from "react-router";
import { GameListPage } from "./modules/GameList/GameListPage";
import { GameDetailPage } from "./modules/GameDetail/GameDetailPage";
import { CreateGamePage } from "./modules/CreateGame/CreateGamePage";
import { EditGamePage } from "./modules/EditGame/EditGamePage";
import { GameLoader } from "./libs/loader/GameLoader";
import { GameRepository } from "./repository/GameRepository";
import { PlatformRepository } from "./repository/PlatformRepository";
import { GameAction } from "./libs/action/GameAction";

const gameRepository: GameRepository = new GameRepository();

// สร้าง Loader และ Action หนึ่งชุด แล้วส่ง repository เดียวกันให้ทั้งสอง
const gameLoader: GameLoader = new GameLoader(gameRepository, new PlatformRepository());
const gameAction: GameAction = new GameAction(gameRepository);

const gameRoute: RouteObject = {
  path: "games",
  children: [
    {
      path: "",
      index: true,
      // Router เรียก loader ก่อน render หน้า เพื่อเตรียมข้อมูลจาก API
      loader: gameLoader.loadGameList.bind(gameLoader),
      Component: GameListPage
    },
    {
      path: ":id",
      // loader อ่าน params.id จาก URL แล้วดึงข้อมูลเกมและ platform
      loader: gameLoader.loadGameDetail.bind(gameLoader),
      Component: GameDetailPage
    },
    {
      path: "new",
      // new ต้องโหลด platform ให้ select ก่อนแสดงฟอร์ม
      loader: gameLoader.loadGameForm.bind(gameLoader),
      // submit ฟอร์มจะส่งมา action นี้
      action: gameAction.createGame.bind(gameAction),
      Component: CreateGamePage
    },
    {
      path: ":id/edit",
      // edit โหลดข้อมูลเกมเดิมรวม platform เพื่อเติมค่าเริ่มต้นในฟอร์ม
      loader: gameLoader.loadGameForm.bind(gameLoader),
      action: gameAction.updateGame.bind(gameAction),
      Component: EditGamePage
    },
    {
      path: ":id/delete",
      // action ของ delete ไม่มี Component เพราะงานนี้ทำเสร็จแล้ว redirect กลับ /games
      action: gameAction.deleteGame.bind(gameAction)
    }
  ]
};


export { gameRoute };
