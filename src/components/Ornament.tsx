export function Ornament({ className }: { className?: string }) {
  return (
    <svg className={className ? `ornament ${className}` : "ornament"} viewBox="0 0 260 24" fill="none" aria-hidden="true">
      <path d="M2 12h96M162 12h96" stroke="currentColor" strokeWidth="1" opacity=".55" />
      <path d="M130 3.5l8.5 8.5-8.5 8.5-8.5-8.5z" stroke="currentColor" strokeWidth="1" />
      <path d="M130 8.5l3.5 3.5-3.5 3.5-3.5-3.5z" fill="currentColor" opacity=".35" />
      <circle cx="108" cy="12" r="2" fill="currentColor" />
      <circle cx="152" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

export function CornerFlourish({ className }: { className?: string }) {
  return (
    <svg className={className ? `corner-flourish ${className}` : "corner-flourish"} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1">
        <path d="M5 94V5h89" opacity=".85" />
        <path d="M13 86V13h73" opacity=".45" />
        <path d="M25 58V25h33" opacity=".8" />
        <path d="M25 25c20 0 32 9 40 28" opacity=".55" />
        <path d="M25 25c0 20 9 32 28 40" opacity=".55" />
        <path d="M25 25c13 2 22 11 24 24-13-2-22-11-24-24Z" fill="currentColor" stroke="none" opacity=".18" />
        <circle cx="25" cy="25" r="1.8" fill="currentColor" stroke="none" />
        <path d="M68 20l4 4-4 4-4-4z" opacity=".5" />
      </g>
    </svg>
  );
}
