export default function OverviewVisual() {
  const vals = [2, 11, 5, 14, 8]
  const k = 6
  return (
    <div className="ov3065" role="img" aria-label="Values below k are removed one by one; count the removals needed so every remaining value is at least k">
      <style>{`
        .ov3065 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3065 .row { display: flex; gap: 8px; }
        .ov3065 .c { width: 36px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3065 .low { color: #dc2626; border-color: #dc2626; animation: ov3065-f 3.2s ease-in-out infinite; }
        .ov3065 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3065-f { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3065 * { animation: none !important } }
      `}</style>
      <div className="row">{vals.map((v, i) => <div key={i} className={`c ${v < k ? 'low' : ''}`}>{v}</div>)}</div>
      <div className="info">red values are below k = {k}; count the operations that clear them</div>
    </div>
  )
}
