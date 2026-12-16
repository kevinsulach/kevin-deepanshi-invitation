import { useEffect, useState } from "react";
import Celebrations from "./components/Celebrations";
import Countdown from "./components/Countdown";
import FallingHearts from "./components/FallingHearts";
import InvitationCard from "./components/InvitationCard";
import MusicToggle, { useBackgroundMusic } from "./components/MusicToggle";
import PhotoPocket from "./components/PhotoPocket";
import { WEDDING } from "./config";

const names = `${WEDDING.groom} & ${WEDDING.bride}`;
const parsedDate = WEDDING.dateISO ? new Date(WEDDING.dateISO) : null;
const date = parsedDate && Number.isFinite(parsedDate.getTime()) ? parsedDate : null;
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: WEDDING.timeZone, weekday: "long", day: "numeric", month: "long", year: "numeric",
});
const shortFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: WEDDING.timeZone, day: "2-digit", month: "2-digit", year: "numeric",
});
const dateText = date ? dateFormat.format(date) : "Date to be announced";
const shortDate = date ? shortFormat.format(date).replace(/\//g, " · ") : "";
const venueLine = [WEDDING.venue, WEDDING.city].filter(Boolean).join(" · ");
const ceremonyLine = [WEDDING.ceremonyLabel, WEDDING.ceremonyTime].filter(Boolean).join(" · ");
const fullAddress = WEDDING.address || [WEDDING.venue, WEDDING.city].filter(Boolean).join(", ");
const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
  `${names} are getting married! ${dateText} · ${[WEDDING.venue, WEDDING.city].filter(Boolean).join(", ")}. Open the invitation${WEDDING.music ? " (sound on)" : ""}: ${WEDDING.siteUrl}`,
)}`;

function ordinal(day: string) {
  const n = Number(day);
  const suffix = n >= 11 && n <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] ?? "th");
  return day + suffix;
}

function getWindowDate() {
  if (!date) return null;
  const parts = dateFormat.formatToParts(date);
  const get = (part: string) => parts.find(({ type }) => type === part)?.value ?? "";
  return { day: ordinal(get("day")), month: get("month"), year: get("year") };
}

const windowDate = getWindowDate();

function downloadCalendar() {
  if (!date || !WEDDING.dateISO) return;
  const stamp = (value: Date) => value.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const escape = (value: string) => value.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\r?\n/g, "\\n");
  const parsedEnd = WEDDING.endISO ? new Date(WEDDING.endISO) : null;
  const end = parsedEnd && Number.isFinite(parsedEnd.getTime()) && parsedEnd.getTime() > date.getTime() ? parsedEnd : null;
  const location = [WEDDING.venue, fullAddress].filter(Boolean).join(", ");
  const description = [
    ceremonyLine,
    WEDDING.celebrationsLabel && WEDDING.celebrations ? `${WEDDING.celebrationsLabel}: ${WEDDING.celebrations}` : "",
    WEDDING.closingNote,
  ].filter(Boolean).join("\n");
  const slug = names.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "wedding";
  const rows = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Save the Date//Wedding Invitation//EN", "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${WEDDING.dateISO.replace(/[^0-9]/g, "")}-${slug}@save-the-date`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(date)}`,
    ...(end ? [`DTEND:${stamp(end)}`] : []),
    `SUMMARY:${escape(`${names}'s wedding`)}`,
    `LOCATION:${escape(location)}`,
    ...(description ? [`DESCRIPTION:${escape(description)}`] : []),
    "END:VEVENT", "END:VCALENDAR", "",
  ];
  const url = URL.createObjectURL(new Blob([rows.join("\r\n")], { type: "text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${slug}-wedding.ics`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const music = useBackgroundMusic(WEDDING.music, WEDDING.musicVolume);

  useEffect(() => {
    document.title = `${names} | Save the Date`;
  }, []);

  function openCard() {
    music.start();
    setOpened(true);
  }

  return (
    <main>
      <FallingHearts />
      <MusicToggle playing={music.playing} visible={music.visible} onToggle={music.toggle} />

      <PhotoPocket opened={opened} onOpen={openCard} dateLabel={windowDate} dateText={dateText} />

      <section id="wedding-details" className="announcement" aria-labelledby="announcement-title" hidden={!opened}>
        <div className="mx-auto flex w-full max-w-lg flex-col items-center px-5 text-center">
          <span className="embossed-initials" aria-hidden="true">
            <span>{Array.from(WEDDING.groom)[0]}</span><span>{Array.from(WEDDING.bride)[0]}</span>
          </span>
          <h2 id="announcement-title">{WEDDING.headline}</h2>

          <div className="wedding-dateline">
            {venueLine && <p>{venueLine}</p>}
            {date ? <time dateTime={WEDDING.dateISO ?? undefined}>{dateText}</time> : <p>{dateText}</p>}
            {ceremonyLine && <p className="wedding-ceremony">{ceremonyLine}</p>}
          </div>

          {date && opened && <Countdown target={date.getTime()} />}
          <p className="announcement-note">{WEDDING.note}</p>

          <div className="detail-actions">
            {WEDDING.replyUrl ? (
              <a className="details-button" href={WEDDING.replyUrl} target="_blank" rel="noopener noreferrer">Share your address</a>
            ) : date ? (
              <button type="button" className="details-button" onClick={downloadCalendar}>Add to calendar</button>
            ) : null}
            {WEDDING.mapUrl && (
              <a className="details-map" href={WEDDING.mapUrl} target="_blank" rel="noopener noreferrer">View location</a>
            )}
          </div>
        </div>
      </section>

      {opened && (
        <>
          <InvitationCard />

          <Celebrations />

          <section className="venue" aria-labelledby="venue-title">
            <div className="venue-card">
              <p className="venue-script" aria-hidden="true">The venue</p>
              <h2 id="venue-title" className="venue-title">{WEDDING.venue}</h2>
              {fullAddress && <p className="venue-address">{fullAddress}</p>}
              <p className="venue-when">
                {date && <time dateTime={WEDDING.dateISO ?? undefined}>{dateText}</time>}
                {WEDDING.ceremonyTime && (
                  <>
                    <span className="venue-dot" aria-hidden="true">·</span>
                    <span>{WEDDING.ceremonyTime}</span>
                  </>
                )}
              </p>
              {(WEDDING.mapUrl || WEDDING.replyUrl) && (
                <div className="detail-actions venue-actions">
                  {WEDDING.mapUrl && (
                    <a className="details-button" href={WEDDING.mapUrl} target="_blank" rel="noopener noreferrer">
                      <svg className="button-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 21s7-6.1 7-12A7 7 0 0 0 5 9c0 5.9 7 12 7 12Z" stroke="currentColor" strokeWidth="1.4" />
                        <circle cx="12" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.4" />
                      </svg>
                      Venue &amp; directions
                    </a>
                  )}
                  {WEDDING.replyUrl && (
                    <a className="details-map" href={WEDDING.replyUrl} target="_blank" rel="noopener noreferrer">Share your address</a>
                  )}
                </div>
              )}
            </div>
          </section>

          <footer className="sign-off">
            <p className="sign-off-label">With love</p>
            <p className="sign-off-names">{names}</p>
            {shortDate && <p className="sign-off-date">{shortDate}</p>}
            {WEDDING.siteUrl && (
              <a className="sign-off-share" href={whatsappShareUrl} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    fill="currentColor"
                    d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.464 3.488"
                  />
                </svg>
                Share on WhatsApp
              </a>
            )}
            {WEDDING.contactEmail && <a href={`mailto:${WEDDING.contactEmail}`}>{WEDDING.contactEmail}</a>}
          </footer>
        </>
      )}
    </main>
  );
}
