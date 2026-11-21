import { NavLink, Outlet } from "react-router";

type AppShellProps = {
  onSignOut: () => void;
};

const TABS = [
  { to: "/", label: "Week", end: true },
  { to: "/wardrobe", label: "Wardrobe", end: false },
  { to: "/style", label: "Style", end: false },
  { to: "/laundry", label: "Laundry", end: false },
];

// Every screen is printed on one long receipt: the shop's name and a barcode at the top,
// asterisks and a thank-you at the foot.
export function AppShell({ onSignOut }: AppShellProps) {
  return (
    <div className="shell">
      <header className="shell-header">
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
            <p className="thanks">Thank you</p>
          </div>
        </div>
      </main>
      <nav className="tabs" aria-label="Main">
        {TABS.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end} className="tab">
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
