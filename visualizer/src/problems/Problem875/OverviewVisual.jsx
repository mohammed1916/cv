export default function OverviewVisual() {
  return (
    <div className="ov-875" role="img" aria-label="Binary search on eating speed: a marker halves the range until the smallest speed that finishes in time remains">
      <style>{`
        .ov-875 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-875 .mark { animation: ov875-bs 4.5s ease-in-out infinite; }
        .ov-875 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov875-bs { 0% { transform: translateX(0); } 35% { transform: translateX(96px); } 70% { transform: translateX(48px); } 100% { transform: translateX(48px); } }
        @media (prefers-reduced-motion: reduce) { .ov-875 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 260 110" width="100%" style={{ maxWidth: 330 }} aria-hidden="true">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((s, i) => (
          <rect key={s} x={14 + i * 30} y="40" width="26" height={10 + s * 5} rx="3" fill="var(--surface2)" stroke="var(--border)" />
        ))}
        <polygon className="mark" points="20,22 30,8 40,22" fill="var(--primary)" />
        <text x="130" y="100" textAnchor="middle" fontSize="11" fill="var(--text-dim)">candidate speeds: halve the range until the smallest one that works</text>
      </svg>
      <p className="cap">Test a middle speed: if it finishes in time, search lower; otherwise search higher.</p>
    </div>
  );
}
