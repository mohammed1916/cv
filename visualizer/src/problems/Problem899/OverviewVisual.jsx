export default function OverviewVisual() {
  return (
    <div className="ov-899" role="img" aria-label="Letters in a queue; with k of at least two any rotation can be reached, shown by the row turning around the loop">
      <style>{`
        .ov-899 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-899 .rot { animation: ov899-rot 5s linear infinite; transform-origin: 140px 50px; }
        .ov-899 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov899-rot { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { .ov-899 .rot { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        <g className="rot">
          {['c', 'a', 'b'].map((ch, i) => {
            const a = (i / 3) * Math.PI * 2;
            return <g key={i}><circle cx={140 + Math.cos(a) * 38} cy={50 + Math.sin(a) * 38} r="14" fill="var(--surface2)" stroke="var(--border)" /><text x={140 + Math.cos(a) * 38} y={55 + Math.sin(a) * 38} textAnchor="middle" fontSize="13" fill="var(--text)">{ch}</text></g>;
          })}
        </g>
        <text x="140" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">move a front letter to the back, repeatedly</text>
      </svg>
      <p className="cap">Two or more moves allow any order, so sort. With one move you can only rotate the string.</p>
    </div>
  );
}
