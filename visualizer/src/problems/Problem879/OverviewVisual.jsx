export default function OverviewVisual() {
  return (
    <div className="ov-879" role="img" aria-label="A table of people used against profit reached, with cells filling as jobs are added">
      <style>{`
        .ov-879 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-879 .fill { animation: ov879-fill 5s ease-in-out infinite; }
        .ov-879 .f2 { animation-delay: 1s; } .ov-879 .f3 { animation-delay: 2s; }
        .ov-879 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov879-fill { 0%, 20% { fill: var(--surface2); } 40%, 100% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov-879 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 260 120" width="100%" style={{ maxWidth: 330 }} aria-hidden="true">
        <text x="6" y="16" fontSize="10" fill="var(--text-dim)">people used →</text>
        {[0, 1, 2, 3].map(c => <text key={'c' + c} x={70 + c * 44} y="16" textAnchor="middle" fontSize="10" fill="var(--text-dim)">{c + 1}</text>)}
        {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => (
          <rect key={r + '' + c} className={'fill' + (r === 1 ? ' f2' : r === 2 ? ' f3' : '')} x={52 + c * 44} y={24 + r * 30} width="38" height="24" rx="4" stroke="var(--border)" />
        )))}
        <text x="6" y="44" fontSize="10" fill="var(--text-dim)">profit</text>
        <text x="6" y="74" fontSize="10" fill="var(--text-dim)">≥ target</text>
      </svg>
      <p className="cap">Each job adds people and profit. Count the choices that stay within the headcount and reach the target.</p>
    </div>
  );
}
