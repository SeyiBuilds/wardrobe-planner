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

// Today's date the way a till prints it: 16/11/2026.
function tillDate(date: Date): string {
  const two = (n: number) => String(n).padStart(2, "0");
  return `${two(date.getDate())}/${two(date.getMonth() + 1)}/${date.getFullYear()}`;
}

// Every screen is printed on one long receipt: the shop's name and a barcode at the top,
// asterisks and a thank-you at the foot.
export function AppShell({ onSignOut }: AppShellProps) {
  return (
    <div className="shell">
      <header className="shell-header">
        <span className="shell-date">{tillDate(new Date())}</span>
        <button type="button" className="text-button" onClick={onSignOut}>
          Sign out
        </button>
      </header>
      <main className="shell-main">
        <div className="receipt">
          <div className="receipt-top" aria-hidden="true">
            <p className="store">Wardrobe</p>
            <span className="barcode" />
            <span className="dashes" />
          </div>
          <Outlet />
          <div className="receipt-foot" aria-hidden="true">
            <p className="asterisks">********</p>
            <p className="thanks">Thanks for dressing with us !!</p>
          </div>
        </div>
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
