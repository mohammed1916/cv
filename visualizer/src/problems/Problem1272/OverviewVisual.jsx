export default function OverviewVisual() {
  return (
    <div className="ov1272" role="img" aria-label="A cut band removes a range from number-line intervals, leaving left and right pieces">
      <style>{`
        .ov1272 svg { width: 100%; max-width: 420px; height: auto; display: block; margin: 0 auto; }
        .ov1272 .bar { fill: var(--surface2); stroke: var(--border); }
        .ov1272 .keep { fill: var(--primary); opacity: .75; }
        .ov1272 .cut { fill: var(--primary); opacity: .18; animation: ov1272-slide 4s ease-in-out infinite; }
        .ov1272 .txt { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1272-slide { 0%,100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
        @media (prefers-reduced-motion: reduce) { .ov1272 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <rect className="bar" x="10" y="20" width="300" height="22" rx="4" />
        <rect className="keep" x="16" y="26" width="80" height="10" rx="3" />
        <rect className="keep" x="200" y="26" width="104" height="10" rx="3" />
        <rect className="cut" x="110" y="14" width="70" height="34" rx="4" />
        <rect className="bar" x="10" y="70" width="300" height="22" rx="4" />
        <rect className="keep" x="16" y="76" width="300" height="10" rx="3" opacity=".35" />
        <text className="txt" x="10" y="115">Shaded band slides across; the parts outside it stay.</text>
      </svg>
    </div>
  )
}
