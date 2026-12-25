export default function OverviewVisual() {
  const vals = [2, 3, 5, 6, 9]
  const bumped = [3, 4, 5, 6, 10]
  return (
    <div className="ov3041" role="img" aria-label="Each value may rise by one; find the longest run of consecutive numbers that results">
      <style>{`
        .ov3041 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3041 .row { display: flex; gap: 6px; }
        .ov3041 .c { width: 30px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3041 .bump { color: var(--text-dim); animation: ov3041-b 3.6s ease-in-out infinite; }
        .ov3041 .run { border-color: var(--primary); color: var(--primary); font-weight: 700; }
        .ov3041 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3041-b { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3041 * { animation: none !important } }
      `}</style>
      <div className="row">{vals.map((v, i) => <div key={i} className="c">{v}</div>)}</div>
      <div className="row">{bumped.map((v, i) => <div key={i} className={`c ${i < 4 ? 'run' : 'bump'}`}>{v}</div>)}</div>
      <div className="info">after each value may rise by one, the highlighted run of consecutive values is the longest</div>
    </div>
  )
}
