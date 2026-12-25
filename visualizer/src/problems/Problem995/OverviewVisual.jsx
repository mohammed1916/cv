export default function OverviewVisual() {
  return (
    <div className="ov-995" role="img" aria-label="A row of bits; a window of length k flips every bit inside it whenever its leftmost bit is still zero">
      <style>{`
        .ov-995 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-995 .win { animation: ov995-w 4.5s steps(4, end) infinite; }
        .ov-995 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov995-w { 0% { transform: translateX(0); } 100% { transform: translateX(120px); } }
        @media (prefers-reduced-motion: reduce) { .ov-995 .win { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[0, 1, 0, 0, 1, 0].map((b, i) => <g key={i}><rect x={14 + i * 42} y="30" width="34" height="28" rx="5" fill={b ? 'var(--surface2)' : 'var(--primary)'} stroke="var(--border)" /><text x={31 + i * 42} y="49" textAnchor="middle" fontSize="12" fill={b ? 'var(--text)' : '#fff'}>{b}</text></g>)}
        <rect className="win" x="10" y="24" width="110" height="40" rx="7" fill="none" stroke="#b45309" strokeWidth="2.5" />
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">a flip window of length k</text>
      </svg>
      <p className="cap">Scan left to right; a zero at the left edge of the window forces a flip there. Track active flips with a counter.</p>
    </div>
  );
}
