export default function OverviewVisual() {
  return (
    <div className="ov-961" role="img" aria-label="A list of double length where one value fills half the slots; a tally of counts reveals it">
      <style>{`
        .ov-961 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-961 .hit { animation: ov961-h 4s ease-in-out infinite; }
        .ov-961 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov961-h { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov-961 .hit { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[5, 1, 5, 9, 5, 2, 5, 7].map((v, i) => <g key={i}><rect className={v === 5 ? 'hit' : ''} x={14 + i * 33} y="30" width="28" height="26" rx="4" stroke="var(--border)" /><text x={28 + i * 33} y="48" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text></g>)}
        <text x="140" y="84" textAnchor="middle" fontSize="11" fill="var(--text-dim)">the value that repeats half the time</text>
      </svg>
      <p className="cap">Half the entries are the same value, so any check of a few nearby positions finds it.</p>
    </div>
  );
}
