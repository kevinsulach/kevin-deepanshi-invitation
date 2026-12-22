import { WEDDING } from "../config";
import { CornerFlourish, Ornament } from "./Ornament";

const families = WEDDING.families.filter(Boolean);

export default function InvitationCard() {
  return (
    <section className="invitation" aria-label="Wedding invitation">
      <article className="invitation-card">
        <CornerFlourish className="corner-flourish--tl" />
        <CornerFlourish className="corner-flourish--tr" />
        <CornerFlourish className="corner-flourish--bl" />
        <CornerFlourish className="corner-flourish--br" />

        <div className="invitation-content">
          {(WEDDING.onkar || WEDDING.blessing) && (
            <p className="invitation-blessing">
              {WEDDING.onkar && (
                <span className="invitation-onkar" lang="pa" aria-hidden="true">{WEDDING.onkar}</span>
              )}
              {WEDDING.blessing}
            </p>
          )}

          {WEDDING.familiesIntro && <p className="invitation-kicker">{WEDDING.familiesIntro}</p>}

          {families.length > 0 && (
            <div className="invitation-families">
              {families.map((line) => <p key={line}>{line}</p>)}
            </div>
          )}

          {WEDDING.familiesRequest && <p className="invitation-request">{WEDDING.familiesRequest}</p>}

          <p className="invitation-names">
            {WEDDING.groom} <span className="invitation-amp">&amp;</span> {WEDDING.bride}
          </p>

          {WEDDING.celebrations && (
            <>
              <Ornament className="invitation-ornament" />
              {WEDDING.celebrationsLabel && (
                <p className="invitation-celebration-label">{WEDDING.celebrationsLabel}</p>
              )}
              <p className="invitation-celebration">{WEDDING.celebrations}</p>
            </>
          )}

          {WEDDING.closingNote && <p className="invitation-closing">{WEDDING.closingNote}</p>}
        </div>

        {/* Watercolour couple artwork — background of the invitation card */}
        <div
          aria-hidden="true"
          className="invitation-art"
          style={{ backgroundImage: "url(./hero-couple-bg.jpg)" }}
        />
      </article>
    </section>
  );
}
