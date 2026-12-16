import { redirect, type RouteObject } from "react-router";
import { gameRoute } from "./Game/game.route";
import { dashboardRoute } from "./Dashboard/dashboard.route";
import { AppLayout } from "../shared/components/AppLayout";

const applicationRoute: Array<RouteObject> = [
  {
    // path "" คือ root ของแอป ส่วน Component AppLayout จะครอบหน้าทุกหน้า
    path: "",
    Component: AppLayout,
    children: [
      {
        // เปิด "/" แล้ว redirect ไป "/games" โดยไม่ต้องแสดงหน้าเปล่า
        index: true,
        loader: () => redirect("/games")
      },
      // gameRoute รับหน้าทุกเส้นทางที่ขึ้นต้นด้วย /games
      gameRoute,
      // dashboardRoute รับเส้นทาง /dashboard
      dashboardRoute,
    ]
  }
];

export {applicationRoute}
