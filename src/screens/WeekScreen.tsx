import { Link } from "react-router";
import { dayTypeLabel, OutfitStrip } from "../components/OutfitParts";
import { usePlanning } from "../lib/planning";
import { useWardrobe } from "../lib/wardrobe";
import { dayName, parseDay, shortDate } from "../lib/week";

// What the week needs next: the weekly check, planning, or nothing.
function WeekAction() {
  const planning = usePlanning();
  const wardrobe = useWardrobe();
  const status = planning.status!;

  if (status.due.length > 0) {
    return (
      <div className="note">
        <p>Weekly check due.</p>
        <Link to="/check" className="action-button">
          Start check
        </Link>
      </div>
    );
  }

  if (status.toPlan.length === 0 || wardrobe.pieces === null) return null;

  if (wardrobe.pieces.length === 0) {
    return <p className="note">Add clothes to start.</p>;
  }

  const label = status.window.sundayEvening
    ? "Plan next week"
    : status.toPlan.length === 7
      ? "Plan this week"
      : "Plan the rest";
  return (
    <div className="button-row">
      <button type="button" className="action-button" disabled={planning.working} onClick={() => void planning.planMissing()}>
        {planning.working ? "Planning…" : label}
      </button>
    </div>
  );
}

export function WeekScreen() {
  const planning = usePlanning();
  const wardrobe = useWardrobe();
  const { status } = planning;

  if (planning.loadError) {
    return (
      <>
        <h1 className="screen-title">This week</h1>
        <div className="note is-alert" role="alert">
          <p>{planning.loadError}</p>
          <button type="button" className="text-button is-strong" onClick={planning.reload}>
            Try again
          </button>
        </div>
      </>
    );
  }

  if (!status || !planning.outfits) {
    return (
      <>
        <h1 className="screen-title">This week</h1>
        <p className="screen-note">Loading…</p>
      </>
    );
  }

  const days = status.shownDays.map(parseDay);
  const outfits = new Map(planning.outfits.map((outfit) => [outfit.day, outfit]));
  const pieces = new Map((wardrobe.pieces ?? []).map((piece) => [piece.id, piece]));
  const planned = status.shownDays.filter((day) => {
    const outfit = outfits.get(day);
    return outfit && outfit.day_type !== "none";
  }).length;
  const inWash = (wardrobe.pieces ?? []).filter((piece) => piece.in_wash).length;

  return (
    <>
      <h1 className="screen-title">{status.showingNextWeek ? "Next week" : "This week"}</h1>
      <p className="screen-subtitle">{receiptDates(days)}</p>

      <div className="week-notices">
        <WeekAction />
        {planning.error && (
          <p className="note is-alert" role="alert">
            {planning.error}
          </p>
        )}
      </div>

      <span className="dashes" aria-hidden="true" />
      <ol className="days">
        {status.shownDays.map((day, index) => {
          const outfit = outfits.get(day);
          const isToday = day === status.window.today;
          return (
            <li key={day}>
              <Link to={`/day/${day}`} className={isToday ? "day is-today" : "day"}>
                <span className="row">
                  <span>
                    <span className="day-name">{dayName(days[index])}</span>{" "}
                    <span className="day-date meta">
                      {shortDate(days[index])}
                      {isToday && <span className="day-today"> · Today</span>}
                    </span>
                  </span>
                  <span className="day-kind">
                    {outfit
                      ? `${dayTypeLabel(outfit.day_type)}${outfit.checked_at && outfit.worn?.length ? " · Worn" : ""}`
                      : day < status.window.today ? "Not planned" : "Not planned yet"}
                  </span>
                </span>
                <OutfitStrip outfit={outfit} pieces={pieces} links={wardrobe.links} />
              </Link>
            </li>
          );
        })}
      </ol>
      <span className="dashes" aria-hidden="true" />

      <div className="totals">
        <p className="row">
          <span>Outfits</span>
          <span>{planned}</span>
        </p>
        <p className="row">
          <span>In the wash</span>
          <span>{inWash}</span>
        </p>
      </div>

      <Link to="/week/usual" className="text-link">
        Usual week
      </Link>
    </>
  );
}

// "16/11 – 22/11/2026", the way a till prints dates.
function receiptDates(days: Date[]): string {
  const two = (n: number) => String(n).padStart(2, "0");
  const first = days[0];
  const last = days[days.length - 1];
  return `${two(first.getDate())}/${two(first.getMonth() + 1)} – ${two(last.getDate())}/${two(last.getMonth() + 1)}/${last.getFullYear()}`;
}
