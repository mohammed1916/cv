export default function OverviewVisual() {
  return (
    <div className="ov-1050" role="img" aria-label="A table of collaboration rows grouped by actor and director pair; pairs that appear at least three times are kept">
      <style>{`
        .ov-1050 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1050 .keep { animation: ov1050-k 4s ease-in-out infinite; }
        .ov-1050 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1050-k { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1050 .keep { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[['A1 / D1', 3, true], ['A2 / D1', 1, false], ['A3 / D2', 4, true]].map(([p, n, ok], i) => <g key={p} className={ok ? 'keep' : ''}><rect x="14" y={20 + i * 26} width="250" height="20" rx="5" fill={ok ? 'var(--primary)' : 'var(--surface2)'} opacity={ok ? 0.8 : 1} stroke="var(--border)" /><text x="24" y={34 + i * 26} fontSize="11" fill={ok ? '#fff' : 'var(--text)'}>{p}: {n} rows {ok ? '→ keep' : '→ drop'}</text></g>)}
        <text x="14" y="104" fontSize="10" fill="var(--text-dim)">sample rows, invented for illustration</text>
      </svg>
      <p className="cap">Group rows by the actor and director pair, count them, and keep the pairs with at least three rows.</p>
    </div>
  );
}
