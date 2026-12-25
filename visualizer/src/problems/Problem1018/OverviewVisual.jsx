export default function OverviewVisual() {
  return (
    <div className="ov-1018" role="img" aria-label="Bits read one at a time; the running remainder modulo five doubles and adds the new bit at each step">
      <style>{`
        .ov-1018 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1018 .rem { animation: ov1018-r 4s steps(4, end) infinite; }
        .ov-1018 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1018-r { 0% { opacity: 0.2; } 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1018 .rem { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[0, 1, 1, 0].map((b, i) => <g key={i}><rect x={14 + i * 52} y="26" width="40" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={34 + i * 52} y="45" textAnchor="middle" fontSize="13" fill="var(--text)">{b}</text></g>)}
        {[0, 1, 3, 1].map((r, i) => <text key={i} className="rem" x={34 + i * 52} y="72" textAnchor="middle" fontSize="12" fill="var(--primary)">{r}</text>)}
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">remainder = (2 × remainder + bit) mod 5</text>
      </svg>
      <p className="cap">Carry only the remainder forward; each prefix is divisible by five when its remainder is zero.</p>
    </div>
  );
}
