import { useEffect, useState } from "react";

const units = [
  ["Days", 86400],
  ["Hours", 3600],
  ["Minutes", 60],
  ["Seconds", 1],
] as const;

export default function Countdown({ target }: { target: number }) {
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    if (Date.now() >= target) return;
    const timer = window.setInterval(() => {
      const next = Date.now();
      setNow(next);
      if (next >= target) window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  const remaining = Math.max(0, Math.ceil((target - now) / 1000));
  const values = units.map(([, step], i) => {
    const rest = i === 0 ? remaining : remaining % units[i - 1][1];
    return String(Math.floor(rest / step)).padStart(2, "0");
  });

  return (
    <div className="countdown" role="timer" aria-label="Time until the wedding">
      {units.map(([label], i) => (
        <div className="countdown-unit" key={label}>
          <span className="countdown-value">{values[i]}</span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  );
}