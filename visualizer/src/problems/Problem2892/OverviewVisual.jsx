export default function OverviewVisual() {
  return (
    <div className="ov2892" role="img" aria-label="Adjacent tiles merge into their product while the product stays under a limit">
      <style>{`
        .ov2892 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2892 .row { display: flex; gap: 6px; align-items: center; }
        .ov2892 .t { min-width: 34px; text-align: center; padding: 6px 4px; border: 1px solid var(--border); border-radius: 6px; background: var(--surface2); }
        .ov2892 .m { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov2892-merge 3.6s ease-in-out infinite; }
        .ov2892 .lim { font-size: 11px; color: var(--text-dim); }
        @keyframes ov2892-merge { 0%, 20% { opacity: 0; transform: scale(0.6) } 40%, 80% { opacity: 1; transform: scale(1) } 100% { opacity: 0; transform: scale(0.6) } }
        @media (prefers-reduced-motion: reduce) { .ov2892 * { animation: none !important } .ov2892 .m { opacity: 1 } }
      `}</style>
      <div className="row">
        <div className="t">2</div><div className="t">3</div><div className="t">4</div>
      </div>
      <div className="row">
        <div className="t m">2×3=6</div><div className="t">4</div>
      </div>
      <div className="lim">merge only while the product stays within the limit</div>
    </div>
  )
}
