export default function OverviewVisual() {
  return (
    <div className="ov-977" role="img" aria-label="A sorted row of negative and positive numbers; the largest square comes from either end and is filled into the output from the back">
      <style>{`
        .ov-977 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-977 .l { animation: ov977-l 4s ease-in-out infinite; }
        .ov-977 .r { animation: ov977-r 4s ease-in-out infinite; }
        .ov-977 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov977-l { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @keyframes ov977-r { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @media (prefers-reduced-motion: reduce) { .ov-977 .l, .ov-977 .r { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[-4, -2, 1, 3, 5].map((v, i) => <g key={i}><rect className={i === 0 ? 'l' : i === 4 ? 'r' : ''} x={14 + i * 52} y="30" width="42" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={35 + i * 52} y="49" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text></g>)}
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">largest square comes from one end; fill output from the back</text>
      </svg>
      <p className="cap">Two pointers from the ends: the bigger absolute value's square goes to the next free slot at the back.</p>
    </div>
  );
}
