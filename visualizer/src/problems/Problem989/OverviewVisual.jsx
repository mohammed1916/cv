export default function OverviewVisual() {
  return (
    <div className="ov-989" role="img" aria-label="A digit list with a carry arrow moving leftward from the rightmost digit as the sum is computed">
      <style>{`
        .ov-989 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-989 .carry { animation: ov989-c 4s ease-in-out infinite; }
        .ov-989 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov989-c { 0%, 100% { transform: translateX(0); opacity: 0.3; } 50% { transform: translateX(-88px); opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-989 .carry { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 2, 0].map((d, i) => <g key={i}><rect x={80 + i * 44} y="50" width="36" height="30" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={98 + i * 44} y="71" textAnchor="middle" fontSize="13" fill="var(--text)">{d}</text></g>)}
        <text x="98" y="20" fontSize="11" fill="var(--text-dim)">+ 9 9</text>
        <text className="carry" x="210" y="40" fontSize="14" fill="#b45309">↖ carry</text>
        <text x="140" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">add from the right; carries move left</text>
      </svg>
      <p className="cap">Add from the last digit, keep the ones digit, and carry the tens into the digit on its left.</p>
    </div>
  );
}
