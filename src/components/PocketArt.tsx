import { useId } from "react";

const sleeveOutline = "M0 0H280V512H187A47 47 0 0 0 93 512H0Z";
const photoOpening = "M80 219.5H200V337H80Z";

export function PocketPaper() {
  const id = useId();
  const face = `${sleeveOutline} ${photoOpening}`;

  return (
    <svg className="pocket-paper" viewBox="0 0 280 512" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}stock`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f7f0e3" />
          <stop offset=".33" stopColor="#eee5d5" />
          <stop offset=".69" stopColor="#e9decc" />
          <stop offset="1" stopColor="#dfd2be" />
        </linearGradient>
        <filter id={`${id}fiber`}>
          <feTurbulence type="fractalNoise" baseFrequency=".68" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <clipPath id={`${id}cut`}>
          <path d={face} clipRule="evenodd" />
        </clipPath>
        <g id={`${id}stitch`}>
          <path d="M-6 0Q0-4.2 6 0Q0 4.2-6 0ZM-4 0H4" />
          <path d="M-6 0L-7 1.2M6 0L7 1.2" />
        </g>
      </defs>

      <path d={face} fill={`url(#${id}stock)`} fillRule="evenodd" />
      <rect width="280" height="512" opacity=".13" filter={`url(#${id}fiber)`} clipPath={`url(#${id}cut)`} />
      <path d={sleeveOutline} stroke="#fffbf2" strokeWidth="1.65" clipPath={`url(#${id}cut)`} />
      <path d="M279 1V511H188M92 511H1" stroke="#988064" strokeWidth=".9" opacity=".48" />
      <path d={photoOpening} stroke="#ad997c" strokeWidth=".8" opacity=".7" />
      <path d="M80 337H200" stroke="#fffcf1" strokeWidth="1.5" opacity=".75" />

      <g stroke="#9a876c" strokeWidth=".7" opacity=".76">
        <rect x="61" y="202" width="158" height="152" rx="10" stroke="#fffaf0" strokeWidth="1.15" />
        <rect x="64" y="205" width="152" height="146" rx="8" strokeDasharray=".75 1.3" />
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i}>
            <use href={`#${id}stitch`} x={70 + i * 14} y="203" />
            <use href={`#${id}stitch`} x={70 + i * 14} y="353" />
          </g>
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i}>
            <use href={`#${id}stitch`} transform={`translate(61 ${215 + i * 14}) rotate(90)`} />
            <use href={`#${id}stitch`} transform={`translate(219 ${215 + i * 14}) rotate(90)`} />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function SatinRibbon({ opened }: { opened: boolean }) {
  const id = useId();

  return (
    <svg className="satin-ribbon" viewBox="0 0 100 232" fill="none" aria-hidden="true">
      <defs>
        <path id={`${id}lettering`} d="M 5 42 Q 50 -13 95 42" />
        <linearGradient id={`${id}left`} x1="0" y1=".69" x2="1" y2="1">
          <stop stopColor="#2a0b17" />
          <stop offset=".23" stopColor="#552033" />
          <stop offset=".43" stopColor="#8d445d" />
          <stop offset=".62" stopColor="#4f132a" />
          <stop offset=".77" stopColor="#63273c" />
          <stop offset="1" stopColor="#30121e" />
        </linearGradient>
        <linearGradient id={`${id}right`} x1="0" y1="1" x2="1" y2=".5">
          <stop stopColor="#230a13" />
          <stop offset=".27" stopColor="#662439" />
          <stop offset=".46" stopColor="#9b4d64" />
          <stop offset=".61" stopColor="#511427" />
          <stop offset=".79" stopColor="#3a1021" />
          <stop offset="1" stopColor="#68283e" />
        </linearGradient>
        <linearGradient id={`${id}shine`} x1="0" y1="0" x2=".35" y2="1">
          <stop stopColor="#e0a0b0" stopOpacity=".75" />
          <stop offset=".28" stopColor="#9e5870" stopOpacity=".07" />
          <stop offset=".64" stopColor="#ab5672" stopOpacity=".6" />
          <stop offset="1" stopColor="#eea8b8" stopOpacity=".18" />
        </linearGradient>
        <linearGradient id={`${id}knot`} x2=".1" y2="1">
          <stop stopColor="#9b5870" />
          <stop offset=".22" stopColor="#431123" />
          <stop offset=".46" stopColor="#843a52" />
          <stop offset=".76" stopColor="#54142c" />
          <stop offset="1" stopColor="#2b0b15" />
        </linearGradient>
        <linearGradient id={`${id}eyelet`} x1="0" y1="0" x2=".8" y2="1">
          <stop stopColor="#fff2c8" />
          <stop offset=".42" stopColor="#b38c49" />
          <stop offset=".7" stopColor="#f7dca0" />
          <stop offset="1" stopColor="#695128" />
        </linearGradient>
      </defs>

      <text className="ribbon-lettering" fill="#f8e9d6" textAnchor="middle">
        <textPath href={`#${id}lettering`} startOffset="50%">
          {opened ? "THE DETAILS" : "PULL TO OPEN"}
        </textPath>
      </text>
      <ellipse cx="50" cy="37" rx="9.2" ry="10.5" fill="#260914" stroke={`url(#${id}eyelet)`} strokeWidth="2.6" />
      <g className="ribbon-cloth">
        <path d="M48 67C33 85 36 114 29 150C24 176 15 199 7 222C24 209 42 189 48 165C53 143 52 110 57 80Z" fill={`url(#${id}left)`} />
        <path d="M51 70C64 79 72 119 75 151C78 177 87 199 93 214C80 207 72 199 60 195C56 181 48 164 49 139C50 114 42 93 45 79Z" fill={`url(#${id}right)`} />
        <path d="M47 78C39 107 43 135 34 165C27 187 18 202 11 215C30 196 44 176 46 151C49 120 47 105 53 83Z" fill={`url(#${id}shine)`} opacity=".53" />
        <path d="M55 81C67 103 65 127 72 158C77 185 82 194 89 209C74 198 68 174 65 150C62 129 64 106 53 85Z" fill={`url(#${id}shine)`} opacity=".56" />
        <path d="M43 60C41 48 42 31 49 30C54 30 59 44 57 58L52 67Z" fill={`url(#${id}right)`} stroke="#522136" strokeWidth=".7" />
        <path d="M47 32Q44 40 46 54" stroke="#d995ac" strokeOpacity=".56" strokeWidth="1.35" strokeLinecap="round" />
        <path d="M41 56C46 59 52 59 59 56C62 60 61 64 56 67C57 69 57 73 55 76C50 78 44 76 43 72L44 67C40 65 38 60 41 56Z" fill={`url(#${id}knot)`} stroke="#471626" strokeWidth=".55" />
        <path d="M42 58Q50 61 59 58M45 67Q50 68 56 65" stroke="#d08ca5" strokeOpacity=".42" strokeWidth="1.15" strokeLinecap="round" />
      </g>
    </svg>
  );
}