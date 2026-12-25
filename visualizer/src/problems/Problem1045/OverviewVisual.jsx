export default function OverviewVisual() {
  return (
    <div className="ov-1045" role="img" aria-label="A purchase table and a product list; a customer qualifies when their distinct products cover every product">
      <style>{`
        .ov-1045 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1045 .ok { animation: ov1045-o 4s ease-in-out infinite; }
        .ov-1045 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1045-o { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1045 .ok { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="20" fontSize="11" fill="var(--text-dim)">products: P1, P2</text>
        {[['c1', 'P1 P2', true], ['c2', 'P1', false], ['c3', 'P2 P2', false]].map(([c, p, ok], i) => <g key={c} className={ok ? 'ok' : ''}><rect x="14" y={32 + i * 24} width="250" height="20" rx="5" fill={ok ? 'var(--primary)' : 'var(--surface2)'} opacity={ok ? 0.8 : 1} stroke="var(--border)" /><text x="24" y={46 + i * 24} fontSize="11" fill={ok ? '#fff' : 'var(--text)'}>{c}: {p} {ok ? '→ keep' : '→ skip'}</text></g>)}
        <text x="14" y="104" fontSize="10" fill="var(--text-dim)">sample rows, invented for illustration</text>
      </svg>
      <p className="cap">Group purchases by customer, count distinct products, and keep the customers who reach the full product count.</p>
    </div>
  );
}
