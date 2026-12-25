export default function OverviewVisual() {
  return (
    <div className="ov2929" role="img" aria-label="Count all splits, then subtract the splits where one child gets too many, using inclusion and exclusion">
      <style>{`
        .ov2929 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2929 .terms { display: flex; gap: 10px; align-items: center; }
        .ov2929 .t { padding: 6px 10px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov2929 .plus { color: #16a34a; animation: ov2929-a 4.5s ease-in-out infinite; }
        .ov2929 .minus { color: #dc2626; animation: ov2929-b 4.5s ease-in-out infinite; }
        .ov2929 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2929-a { 0%, 100% { opacity: 0.5 } 30%, 60% { opacity: 1 } }
        @keyframes ov2929-b { 0%, 30% { opacity: 0.3 } 60%, 100% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2929 * { animation: none !important } }
      `}</style>
      <div className="terms">
        <span className="t">all splits</span>
        <span className="minus">− one child over</span>
        <span className="plus">+ two over</span>
        <span className="t">= answer</span>
      </div>
      <div className="info">closed form, so large totals stay fast</div>
    </div>
  )
}
