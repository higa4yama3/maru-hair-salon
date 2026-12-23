import { memo, useCallback, MouseEvent } from "react";

interface NavProps {
  readonly scrolled: boolean;
  readonly onNavigate: (target: string) => void;
}

const NAV_ITEMS = [
  { label: "メニュー", target: "menu", href: "#menu" },
  { label: "日時", target: "reserve", href: "#calendar" },
  { label: "店舗", target: "info", href: "#info" },
] as const;

export const Nav = memo(function Nav({
  scrolled,
  onNavigate,
}: NavProps) {
  const handleHomeClick = useCallback(
    (e: MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      onNavigate("home");
    },
    [onNavigate]
  );

  return (
    <nav className={scrolled ? "scrolled" : ""} aria-label="メインナビゲーション">
      <div className="wrap nav-inner">
        <a
          className="display nav-logo"
          href="#top"
          onClick={handleHomeClick}
          aria-label="maru ホームに戻る"
        >
          maru
        </a>
        <div className="nav-links">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.target}
              href={item.href}
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.target);
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
});
