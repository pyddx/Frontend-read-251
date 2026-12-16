import type { ReactElement, ReactNode } from "react";
import { Outlet } from "react-router";
import { Navbar } from "./Navbar";

interface AppLayoutProps {
  children?: ReactNode;
}

function AppLayout({ children }: AppLayoutProps): ReactElement {
  return (
    <>
      {/* Navbar แสดงทุก route ที่อยู่ภายใต้ application route */}
      <Navbar />
      {/* children ใช้เมื่อผู้ใช้ส่ง JSX ตรง; ไม่งั้น Outlet แสดง child route */}
      <main>{children ?? <Outlet />}</main>
    </>
  );
}

export { AppLayout };
export type { AppLayoutProps };
