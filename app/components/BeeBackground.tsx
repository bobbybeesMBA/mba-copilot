// Decorative bees that drift slowly behind the app. Purely visual: hidden from
// screen readers, never catches clicks, and stands still for people who ask
// their system for reduced motion.

type BeeFlight = {
  top: string; // where the bee crosses the screen, as a share of its height
  size: number; // px
  duration: number; // seconds for one crossing
  delay: number; // seconds, negative so bees are mid-flight on first paint
  reverse?: boolean; // fly right to left
};

const FLIGHTS: BeeFlight[] = [
  { top: '12%', size: 34, duration: 38, delay: -4 },
  { top: '28%', size: 24, duration: 52, delay: -30, reverse: true },
  { top: '44%', size: 30, duration: 44, delay: -12 },
  { top: '61%', size: 22, duration: 58, delay: -41, reverse: true },
  { top: '74%', size: 36, duration: 41, delay: -22 },
  { top: '86%', size: 26, duration: 49, delay: -7, reverse: true },
  { top: '20%', size: 20, duration: 63, delay: -50 },
  { top: '52%', size: 28, duration: 55, delay: -18, reverse: true },
];

function Bee({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="bee-body">
      {/* wings */}
      <g className="bee-wings">
        <ellipse cx="26" cy="20" rx="11" ry="14" fill="#e0f2fe" stroke="#94a3b8" strokeWidth="1.5" opacity="0.85" />
        <ellipse cx="38" cy="20" rx="11" ry="14" fill="#e0f2fe" stroke="#94a3b8" strokeWidth="1.5" opacity="0.85" />
      </g>
      {/* stinger */}
      <path d="M8 38 L2 40 L8 42 Z" fill="#1f2937" />
      {/* body */}
      <ellipse cx="30" cy="40" rx="22" ry="14" fill="#fbbf24" stroke="#1f2937" strokeWidth="2" />
      {/* stripes */}
      <path d="M22 27 Q19 40 22 53" stroke="#1f2937" strokeWidth="5" fill="none" />
      <path d="M33 26.5 Q30 40 33 53.5" stroke="#1f2937" strokeWidth="5" fill="none" />
      {/* head */}
      <circle cx="52" cy="38" r="9" fill="#1f2937" />
      <circle cx="55" cy="35" r="2.2" fill="#ffffff" />
      {/* antennae */}
      <path d="M54 30 Q57 22 61 21" stroke="#1f2937" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M50 30 Q51 22 55 19" stroke="#1f2937" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function BeeBackground() {
  return (
    <div aria-hidden="true" className="bee-layer">
      {FLIGHTS.map((f, i) => (
        <div
          key={i}
          className={`bee-flight${f.reverse ? ' bee-flight-reverse' : ''}`}
          style={{
            top: f.top,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        >
          <div className="bee-bob" style={{ animationDelay: `${(i * 0.37).toFixed(2)}s` }}>
            <Bee size={f.size} />
          </div>
        </div>
      ))}
    </div>
  );
}
