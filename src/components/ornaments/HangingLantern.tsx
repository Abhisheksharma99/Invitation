import { useId } from "react";

/**
 * A gold lantern on a chain, hung from the top edge of its parent. `drop` is
 * the length of chain, in the lantern's own units (the lantern is 60 wide).
 * It sways and its light breathes while an ancestor carries `data-live`.
 */
export function HangingLantern({ drop = 160, className = "" }: { drop?: number; className?: string }) {
  const id = useId();
  const links = Math.floor(drop / 12);
  return (
    <svg viewBox={`0 0 60 ${drop + 124}`} className={`lantern-hung ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" style={{ stopColor: "var(--paper-raised)" }} />
          <stop offset="0.55" style={{ stopColor: "var(--glow)" }} />
          <stop offset="1" style={{ stopColor: "var(--flame)" }} />
        </radialGradient>
      </defs>
      {Array.from({ length: links }, (_, i) => (
        <ellipse key={i} cx="30" cy={6 + i * 12} rx="2.6" ry="5.4" fill="none" stroke="var(--gold)" strokeWidth="1.3" />
      ))}
      <g transform={`translate(0 ${drop})`}>
        {/* light spilling out */}
        <circle className="lantern-light" cx="30" cy="62" r="29" fill="var(--glow)" opacity="0.55" />
        {/* ring, cap */}
        <circle cx="30" cy="5" r="4.5" fill="none" stroke="var(--gold)" strokeWidth="2" />
        <path d="M30 9C22 14 13 16 11 26H49C47 16 38 14 30 9Z" fill="var(--gold)" stroke="var(--gold-deep)" strokeWidth="1" />
        <path d="M8 26H52V32H8Z" fill="var(--brass)" />
        {/* glass */}
        <path d="M12 32H48L45 88H15Z" fill={`url(#${id})`} stroke="var(--gold-deep)" strokeWidth="1" />
        <path d="M22 32L23.5 88M30 32V88M38 32L36.5 88" fill="none" stroke="var(--gold)" strokeWidth="1.6" />
        <path d="M13.5 50H46.5M14.5 70H45.5" fill="none" stroke="var(--gold)" strokeWidth="1.6" />
        {/* base, drop */}
        <path d="M11 88H49V94H11Z" fill="var(--brass)" />
        <path d="M16 94H44C42 102 36 104 30 110C24 104 18 102 16 94Z" fill="var(--gold)" stroke="var(--gold-deep)" strokeWidth="1" />
        <circle cx="30" cy="115" r="3.5" fill="var(--gold-deep)" />
      </g>
    </svg>
  );
}
