import { NavLink, Outlet } from "react-router";
import { HangerIcon, SparkleIcon, WasherIcon, WeekIcon } from "./TabIcons";

type AppShellProps = {
  onSignOut: () => void;
};

const TABS = [
  { to: "/", label: "This week", end: true, Icon: WeekIcon },
  { to: "/wardrobe", label: "Wardrobe", end: false, Icon: HangerIcon },
  { to: "/style", label: "Style", end: false, Icon: SparkleIcon },
  { to: "/laundry", label: "Laundry", end: false, Icon: WasherIcon },
];

export function AppShell({ onSignOut }: AppShellProps) {
  return (
    <div className="shell">
      <header className="shell-header">
        <span className="masthead" aria-hidden="true">
          Wardrobe
        </span>
        <button type="button" className="text-button" onClick={onSignOut}>
          Sign out
        </button>
      </header>
      <main className="shell-main">
        <Outlet />
      </main>
      <nav className="tabs" aria-label="Main">
        {TABS.map(({ to, label, end, Icon }) => (
          <NavLink key={to} to={to} end={end} className="tab">
            <Icon className="tab-icon" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
