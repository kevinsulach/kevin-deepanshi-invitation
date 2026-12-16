import { useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import { WEDDING } from "../config";
import { PocketPaper, SatinRibbon } from "./PocketArt";

type DateLabel = { day: string; month: string; year: string };

type Drag = { id: number; startY: number; distance: number; limit: number };

const couple = `${WEDDING.groom} and ${WEDDING.bride}`;
const photoLabels = [
  `${couple} together by the river`,
  `${couple} on a boat at sea`,
  `${couple} in a coastal town`,
];

function nameSize(name: string): CSSProperties {
  return { "--name-size": `${Math.min(32.4, 175 / Math.max(name.length, 1))}cqw` } as CSSProperties;
}

export default function PhotoPocket({
  opened, onOpen, dateLabel, dateText,
}: {
  opened: boolean;
  onOpen: () => void;
  dateLabel: DateLabel | null;
  dateText: string;
}) {
  const [offset, setOffset] = useState(0);
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);

  function startPull(e: PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    suppressClick.current = false;
    if (opened) return;
    const limit = e.currentTarget.closest(".paper-sleeve")?.clientWidth ?? 240;
    drag.current = { id: e.pointerId, startY: e.clientY, distance: 0, limit };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function movePull(e: PointerEvent<HTMLButtonElement>) {
    const active = drag.current;
    if (!active || active.id !== e.pointerId) return;
    active.distance = e.clientY - active.startY;
    if (Math.abs(active.distance) > 8) suppressClick.current = true;
    setOffset(Math.min(active.limit, Math.max(0, active.distance - 4)));
  }

  function finishPull(e: PointerEvent<HTMLButtonElement>) {
    const active = drag.current;
    if (!active || active.id !== e.pointerId) return;
    if (e.type === "pointerup" && active.distance > 38) onOpen();
    drag.current = null;
    setOffset(0);
  }

  function activate(e: MouseEvent<HTMLButtonElement>) {
    const followedDrag = suppressClick.current && e.detail !== 0;
    suppressClick.current = false;
    if (followedDrag) return;
    if (opened) document.getElementById("wedding-details")?.scrollIntoView({ block: "start" });
    else onOpen();
  }

  return (
    <header className={`cover ${opened ? "is-open" : ""}`}>
      <div className="pocket-scene">
        <div className="pocket-layout">
          <div className="paper-sleeve">
            <div className="paper-back" aria-hidden="true" />

            <div className="date-window" aria-hidden="true">
              {dateLabel ? (
                <>
                  <span>{dateLabel.day}</span>
                  <span>{dateLabel.month}</span>
                  <span>{dateLabel.year}</span>
                </>
              ) : (
                <span className="window-tbd">Date to follow</span>
              )}
            </div>

            <div
              className={`film-insert ${offset > 0 ? "is-dragging" : ""}`}
              style={{ "--drag-offset": `${offset}px` } as CSSProperties}
            >
              <ol className="film-photos" aria-hidden={!opened} aria-label="A photo strip of the couple">
                {WEDDING.photos.map((src, index) => (
                  <li key={index}>
                    <img src={src} alt={photoLabels[index] ?? `${couple} together`} width={640} height={640} draggable={false} />
                  </li>
                ))}
              </ol>
              <button
                type="button"
                className="ribbon-pull"
                aria-expanded={opened}
                aria-controls="wedding-details"
                aria-label={opened ? "Go to wedding details" : "Pull the ribbon to reveal the wedding date"}
                onPointerDown={startPull}
                onPointerMove={movePull}
                onPointerUp={finishPull}
                onPointerCancel={finishPull}
                onLostPointerCapture={finishPull}
                onClick={activate}
              >
                <SatinRibbon opened={opened} />
              </button>
            </div>

            <PocketPaper />

            <h1 className="pocket-names" aria-label={`${WEDDING.groom} and ${WEDDING.bride}`}>
              <span className="pocket-first" style={nameSize(WEDDING.groom)}>{WEDDING.groom}</span>
              <span className="pocket-amp">&amp;</span>
              <span className="pocket-second" style={nameSize(WEDDING.bride)}>{WEDDING.bride}</span>
            </h1>
            <p className="pocket-label">Save the date</p>
            <p className="sr-only" role="status">{opened ? `Wedding date: ${dateText}` : ""}</p>
          </div>
        </div>
      </div>
    </header>
  );
}