export default function OverviewVisual() {
  return (
    <div className="ov2888" role="img" aria-label="Rows of the second table slide under the first so they stack">
      <style>{`
        .ov2888 { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2888 .t { width: 150px; padding: 5px 10px; border: 1px solid var(--border); border-radius: 6px; background: var(--surface2); }
        .ov2888 .b { border-color: var(--primary); color: var(--primary); animation: ov2888-slide 3.4s ease-in-out infinite; }
        .ov2888 .stack { position: relative; width: 150px; height: 84px; }
        .ov2888 .stack .t { position: absolute; left: 0; }
        .ov2888 .stack .a { top: 0; }
        .ov2888 .stack .c { top: 32px; animation: ov2888-slide 3.4s ease-in-out infinite; }
        @keyframes ov2888-slide { 0%, 20% { transform: translateY(-32px); opacity: 0.4 } 55%, 90% { transform: translateY(0); opacity: 1 } 100% { transform: translateY(-32px); opacity: 0.4 } }
        @media (prefers-reduced-motion: reduce) { .ov2888 * { animation: none !important } }
      `}</style>
      <div className="stack">
        <div className="t a">table A rows</div>
        <div className="t c" style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}>table B rows</div>
      </div>
      <div>same columns, one taller table</div>
    </div>
  )
}
