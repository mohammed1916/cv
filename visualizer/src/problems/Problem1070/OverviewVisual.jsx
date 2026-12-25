export default function OverviewVisual() {
  return (
    <div className="ov-1070" role="img" aria-label="Each product's sales grouped; the first sale year is found per product and every row in that year is kept">
      <style>{`
        .ov-1070 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1070 .first { animation: ov1070-f 4s ease-in-out infinite; }
        .ov-1070 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1070-f { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1070 .first { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[[2019, 'P1'], [2021, 'P1'], [2020, 'P2']].map(([y, p], i) => <g key={i} className={i !== 1 ? 'first' : ''}><rect x="14" y={18 + i * 24} width="250" height="20" rx="5" fill={i !== 1 ? 'var(--primary)' : 'var(--surface2)'} opacity={i !== 1 ? 0.8 : 1} stroke="var(--border)" /><text x="24" y={32 + i * 24} fontSize="11" fill={i !== 1 ? '#fff' : 'var(--text)'}>{p} sold in {y} {i !== 1 ? '→ first year' : ''}</text></g>)}
        <text x="14" y="92" fontSize="10" fill="var(--text-dim)">sample rows, invented for illustration</text>
      </svg>
      <p className="cap">Find each product's first sale year; keep every sale row that falls in that year.</p>
    </div>
  );
}
