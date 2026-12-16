import { useContext, useState, type ReactElement } from "react";
import { StatusFilterContext } from "../../context/status-filter/StatusFilterContext";

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  brandName?: string;
  items?: Array<NavItem>;
  activeHref?: string;
}

const DEFAULT_ITEMS: Array<NavItem> = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Games", href: "/games" },
  { label: "New Game", href: "/games/new" },
];

function Navbar({
  brandName = "INT251 Games",
  items = DEFAULT_ITEMS,
  activeHref = "/",
}: NavbarProps): ReactElement {
  // useState ควบคุมเมนูมือถือแยกจาก filter context
  const [isOpen, setIsOpen] = useState<boolean>(false);
  // useContext อ่านค่า filter ล่าสุดจาก Provider ที่ครอบ Router
  const { selectedStatus, selectedGenre } = useContext(StatusFilterContext);

  return (
    <header className="sticky top-0 z-50 border-b border-game-gold/30 bg-gradient-to-r from-game-ink via-primary to-secondary text-surface shadow-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3"
      >
        <a
          href="/"
          className="flex items-center gap-2 text-xl font-bold tracking-wide text-surface transition-opacity hover:opacity-90"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-game-gold/60 bg-game-gold text-sm text-game-ink"
          >
            G
          </span>
          {brandName}
        </a>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-2 md:flex">
          {/* Navbar แสดงข้อความเท่านั้น ไม่แก้ filter เอง */}
          <li className="text-sm text-surface">
            Status: {selectedStatus}
          </li>
          <li className="text-sm text-surface">
            Genre: {selectedGenre}
          </li>
          {items.map((item: NavItem): ReactElement => {
            const isActive: boolean = activeHref === item.href;

            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-game-gold text-game-ink"
                      : "text-surface hover:bg-secondary hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((prev: boolean): boolean => !prev)}
          className="inline-flex items-center justify-center rounded-md bg-secondary p-2 text-surface transition-colors hover:bg-accent hover:text-white md:hidden"
        >
          <span className="text-sm font-semibold">
            {isOpen ? "✕" : "☰"}
          </span>
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="border-t border-accent/40 bg-secondary px-4 py-3 md:hidden">
          <ul className="flex flex-col gap-1.5">
            <li className="text-sm text-surface">
              Status: {selectedStatus}
            </li>
            <li className="text-sm text-surface">
              Genre: {selectedGenre}
            </li>
            {items.map((item: NavItem): ReactElement => {
              const isActive: boolean = activeHref === item.href;

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-game-gold text-game-ink"
                        : "text-surface hover:bg-primary hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}

export { Navbar };
export type { NavItem, NavbarProps };