export default function OverviewVisual() {
  return (
    <div className="ov-871" role="img" aria-label="A car drives a line; when its fuel gauge empties it refuels at the largest station it has already passed">
      <style>{`
        .ov-871 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-871 .car { animation: ov871-drive 6s ease-in-out infinite; }
        .ov-871 .fuel { animation: ov871-fuel 6s linear infinite; transform-origin: left center; }
        .ov-871 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov871-drive { 0% { transform: translateX(0); } 100% { transform: translateX(180px); } }
        @keyframes ov871-fuel { 0% { transform: scaleX(1); } 50% { transform: scaleX(0.1); } 60% { transform: scaleX(1); } 100% { transform: scaleX(0.3); } }
        @media (prefers-reduced-motion: reduce) { .ov-871 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 260 110" width="100%" style={{ maxWidth: 330 }} aria-hidden="true">
        <line x1="20" y1="70" x2="240" y2="70" stroke="var(--border)" strokeWidth="3" />
        <circle cx="70" cy="70" r="8" fill="#b45309" />
        <circle cx="150" cy="70" r="12" fill="#b45309" />
        <circle cx="220" cy="70" r="6" fill="#b45309" />
        <text x="70" y="52" textAnchor="middle" fontSize="10" fill="var(--text-dim)">5</text>
        <text x="150" y="52" textAnchor="middle" fontSize="10" fill="var(--text-dim)">12</text>
        <g className="car">
          <rect x="16" y="50" width="26" height="14" rx="4" fill="var(--primary)" />
        </g>
        <rect x="20" y="92" width="120" height="8" rx="4" fill="var(--surface2)" />
        <rect className="fuel" x="20" y="92" width="120" height="8" rx="4" fill="var(--primary)" />
      </svg>
      <p className="cap">Out of fuel? Go back to the biggest station you passed and fill up there.</p>
    </div>
  );
}
