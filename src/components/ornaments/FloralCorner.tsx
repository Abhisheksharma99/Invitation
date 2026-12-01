// A corner of the garden: broad leaves, jasmine, daisies and sprigs of pink
// blossom, growing up from the bottom-left corner of its box. Mirror it for
// the right-hand corner. Original artwork.

const LEAF = "M0 0C-26 -34 -24 -92 0 -128C24 -92 26 -34 0 0Z";

function Leaf({ x, y, turn, size = 1, light = false }: { x: number; y: number; turn: number; size?: number; light?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <path d={LEAF} fill={light ? "var(--leaf-light)" : "var(--leaf)"} />
      <path d="M0 -4V-120" stroke="var(--gold)" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M0 -28L-13 -46M0 -28L13 -46M0 -56L-15 -76M0 -56L15 -76M0 -84L-11 -100M0 -84L11 -100" stroke="var(--gold)" strokeWidth="0.9" strokeLinecap="round" fill="none" opacity="0.75" />
    </g>
  );
}

/** A jasmine: two rings of pointed white petals round a small golden heart. */
function Jasmine({ x, y, size = 1, turn = 0 }: { x: number; y: number; size?: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`} stroke="var(--gold)" strokeOpacity="0.55" strokeWidth="0.9">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path key={angle} d="M0 0C-11 -9 -10 -24 0 -32C10 -24 11 -9 0 0Z" transform={`rotate(${angle})`} fill="var(--paper-raised)" />
      ))}
      {[30, 90, 150, 210, 270, 330].map((angle) => (
        <path key={angle} d="M0 0C-7 -6 -6 -15 0 -20C6 -15 7 -6 0 0Z" transform={`rotate(${angle})`} fill="var(--paper)" />
      ))}
      <circle r="4.5" fill="var(--gold)" stroke="none" />
    </g>
  );
}

function Daisy({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {Array.from({ length: 10 }, (_, i) => (
        <ellipse key={i} cx="0" cy="-8" rx="2.6" ry="6.5" transform={`rotate(${i * 36})`} fill="var(--paper-raised)" stroke="var(--glow)" strokeWidth="0.6" />
      ))}
      <circle r="3.4" fill="var(--flame)" />
    </g>
  );
}

/** A tall sprig of small pink blossom. */
function Sprig({ x, y, turn, height = 90 }: { x: number; y: number; turn: number; height?: number }) {
  const buds = Math.floor(height / 9);
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d={`M0 0V${-height}`} stroke="var(--leaf-light)" strokeWidth="1.4" strokeLinecap="round" />
      {Array.from({ length: buds }, (_, i) => {
        const up = 14 + i * 9;
        const out = (1 - i / buds) * 9 + 3;
        return (
          <g key={i} fill={i % 3 === 0 ? "var(--rose)" : "var(--blush)"}>
            <circle cx={-out} cy={-up} r={3.4 - i * 0.12} />
            <circle cx={out} cy={-up - 4} r={3.4 - i * 0.12} />
          </g>
        );
      })}
      <circle cy={-height - 3} r="2.6" fill="var(--blush)" />
    </g>
  );
}

/** Small golden mimosa beads on a stem. */
function Mimosa({ x, y, turn }: { x: number; y: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d="M0 0C4 -22 2 -44 8 -62" stroke="var(--leaf)" strokeWidth="1.2" fill="none" />
      {[[3, -16], [-3, -26], [6, -34], [0, -44], [9, -50], [5, -60], [11, -66]].map(([cx, cy]) => (
        <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="3.6" fill="var(--flame)" opacity="0.9" />
      ))}
    </g>
  );
}

export function FloralCorner({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 320" className={className} aria-hidden="true">
      {/* leaves at the back */}
      <Leaf x={34} y={196} turn={-8} size={1.25} />
      <Leaf x={64} y={214} turn={28} size={1.05} light />
      <Leaf x={96} y={250} turn={62} size={0.95} />
      <Leaf x={14} y={250} turn={-30} size={0.8} light />
      {/* pink blossom along the foot */}
      <Sprig x={150} y={322} turn={-6} height={96} />
      <Sprig x={176} y={322} turn={5} height={78} />
      <Sprig x={202} y={322} turn={-3} height={88} />
      <Sprig x={228} y={322} turn={8} height={66} />
      <Sprig x={250} y={322} turn={-4} height={76} />
      <Mimosa x={104} y={236} turn={24} />
      <Mimosa x={60} y={170} turn={-18} />
      {/* flowers in front */}
      <Jasmine x={38} y={226} size={1.3} />
      <Jasmine x={88} y={262} size={1.1} turn={20} />
      <Jasmine x={30} y={288} size={1.2} turn={40} />
      <Jasmine x={126} y={296} size={0.9} turn={10} />
      <Jasmine x={74} y={306} size={0.85} turn={30} />
      <Daisy x={120} y={254} />
      <Daisy x={144} y={280} size={0.85} />
      <Daisy x={12} y={258} size={0.8} />
      <Daisy x={166} y={306} size={0.9} />
      <Daisy x={104} y={312} size={0.7} />
    </svg>
  );
}
