import { useId, useRef, useState, type KeyboardEvent } from "react";
import { WEDDING, type ScheduleSide } from "../config";
import { Ornament } from "./Ornament";

const { schedule } = WEDDING;

function formatDay(dateISO: string) {
  const [year, month, day] = dateISO.split("-").map(Number);
  if (!year || !month || !day) return { weekday: "", day: "", month: "" };
  // Format the calendar date itself in UTC so the weekday never shifts between time zones.
  const date = new Date(Date.UTC(year, month - 1, day, 12));
  const parts = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options }).format(date);
  return {
    weekday: parts({ weekday: "short" }).toUpperCase(),
    day: parts({ day: "2-digit" }),
    month: parts({ month: "short" }).toUpperCase(),
  };
}

export default function Celebrations() {
  const sides: ScheduleSide[] = schedule.sides;
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  if (!sides || sides.length === 0) return null;
  const side = sides[Math.min(active, sides.length - 1)];

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = sides.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = active === last ? 0 : active + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = active === 0 ? last : active - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section className="celebrations" aria-labelledby={`${baseId}-title`}>
      <div className="celebrations-card">
        {WEDDING.onkar && (
          <p className="celebrations-onkar" aria-hidden="true">{WEDDING.onkar}</p>
        )}
        <h2 id={`${baseId}-title`} className="celebrations-title">{schedule.title}</h2>
        {schedule.intro && <p className="celebrations-intro">{schedule.intro}</p>}
        <Ornament className="celebrations-ornament" />

        <div className="side-tabs" role="tablist" aria-label="Choose a side of the family" onKeyDown={handleKeyDown}>
          {sides.map((item, index) => (
            <button
              key={item.id}
              ref={(el) => { tabRefs.current[index] = el; }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={index === active}
              aria-controls={`${baseId}-panel`}
              tabIndex={index === active ? 0 : -1}
              className={`side-tab ${index === active ? "is-active" : ""}`}
              onClick={() => setActive(index)}
            >
              <span className="side-tab-name">{item.label}</span>
              {item.family && <span className="side-tab-family">{item.family}</span>}
            </button>
          ))}
        </div>

        <div
          key={side.id}
          className="side-panel"
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${side.id}`}
          tabIndex={0}
        >
          {side.days.map((day) => {
            const d = formatDay(day.date);
            const items = day.items ?? [];
            return (
              <article className="celebration-day" key={`${side.id}-${day.date}-${day.title}`}>
                <div className="celebration-date" aria-hidden="true">
                  <span className="celebration-weekday">{d.weekday}</span>
                  <span className="celebration-daynum">{d.day}</span>
                  <span className="celebration-month">{d.month}</span>
                </div>

                <div className="celebration-body">
                  <h3 className="celebration-name">
                    <span className="sr-only">{d.weekday} {d.day} {d.month} — </span>
                    {day.title}
                  </h3>
                  {day.subtitle && <p className="celebration-subtitle">{day.subtitle}</p>}
                  {day.tagline && <p className="celebration-subtitle">{day.tagline}</p>}

                  {items.length > 0 ? (
                    <ul className="celebration-items">
                      {items.map((item) => (
                        <li key={`${item.time}-${item.title}`}>
                          <span className="celebration-time">{item.time}</span>
                          <span className="celebration-item-title">
                            {item.title}
                            {item.mapUrl && (
                              <a
                                className="celebration-item-map"
                                href={item.mapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open map for ${item.title}`}
                              >
                                Map <span aria-hidden="true">↗</span>
                              </a>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="celebration-tba">{day.note || "Time & venue to be announced"}</p>
                  )}

                  {day.venue && (
                    <div className="celebration-venue">
                      <p className="celebration-venue-name">{day.venue.name}</p>
                      {day.venue.address && <p className="celebration-venue-address">{day.venue.address}</p>}
                      {day.venue.mapUrl && (
                        <a
                          className="celebration-map"
                          href={day.venue.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Open in maps <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {schedule.closing && <p className="celebrations-closing">{schedule.closing}</p>}
      </div>
    </section>
  );
}
