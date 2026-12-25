export default function OverviewVisual() {
  return (
    <div className="ov1326" role="img" aria-label="Taps along a garden each water a circle of radius; the fewest taps must cover the whole length">
      <style>{`
        .ov1326 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1326 .strip { fill: var(--surface2); stroke: var(--border); }
        .ov1326 .spray { fill: var(--primary); opacity: .3; animation: ov1326-pulse 4s ease-in-out infinite; }
        .ov1326 .tap { fill: var(--text-dim); }
        .ov1326 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1326-pulse { 0%,100% { opacity: .15; } 50% { opacity: .5; } }
        @media (prefers-reduced-motion: reduce) { .ov1326 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <rect className="strip" x="10" y="70" width="300" height="12" rx="4" />
        <ellipse className="spray" cx="60" cy="62" rx="50" ry="30" />
        <ellipse className="spray" cx="150" cy="62" rx="60" ry="30" style={{animationDelay:'1s'}} />
        <ellipse className="spray" cx="260" cy="62" rx="50" ry="30" style={{animationDelay:'2s'}} />
        <circle className="tap" cx="60" cy="70" r="4" /><circle className="tap" cx="150" cy="70" r="4" /><circle className="tap" cx="260" cy="70" r="4" />
        <text className="cap" x="10" y="118">Each tap covers a span. Use the fewest taps to cover the length.</text>
      </svg>
    </div>
  )
}
