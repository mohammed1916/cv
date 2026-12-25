export default function OverviewVisual() {
  return (
    <div className="ov-864" role="img" aria-label="A grid walk that picks up keys, with a bitmask of keys held growing as the walker moves">
      <style>{`
        .ov-864 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-864 .walker { animation: ov864-walk 6s steps(1, end) infinite; }
        .ov-864 .mask { animation: ov864-mask 6s steps(1, end) infinite; }
        .ov-864 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov864-walk { 0% { transform: translate(0, 0); } 25% { transform: translate(40px, 0); } 50% { transform: translate(40px, 40px); } 75% { transform: translate(80px, 40px); } 100% { transform: translate(80px, 40px); } }
        @keyframes ov864-mask { 0%, 24% { opacity: 0.2; } 25%, 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-864 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 130" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        {[0, 1, 2].map(r => [0, 1, 2].map(c => (
          <rect key={r + '' + c} x={20 + c * 40} y={14 + r * 40} width="34" height="34" rx="4" fill="var(--surface2)" stroke="var(--border)" />
        )))}
        <text x="37" y="36" textAnchor="middle" fontSize="12" fill="var(--text)">@</text>
        <text x="77" y="36" textAnchor="middle" fontSize="12" fill="#b45309">a</text>
        <text x="117" y="76" textAnchor="middle" fontSize="12" fill="var(--primary)">A</text>
        <text x="157" y="76" textAnchor="middle" fontSize="12" fill="#b45309">b</text>
        <circle className="walker" cx="37" cy="31" r="7" fill="var(--primary)" />
        <text x="160" y="22" fontSize="11" fill="var(--text-dim)">keys held</text>
        <rect className="mask" x="160" y="28" width="56" height="22" rx="5" fill="var(--primary)" />
        <text className="mask" x="188" y="43" textAnchor="middle" fontSize="11" fill="#fff">a b</text>
      </svg>
      <p className="cap">Search over (position, keys held). Doors open only once their matching key is in the set.</p>
    </div>
  );
}
