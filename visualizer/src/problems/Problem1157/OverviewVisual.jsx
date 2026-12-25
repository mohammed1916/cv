export default function OverviewVisual() {
  const arr = [1, 1, 2, 1, 1, 3]
  const range = [0, 4]
  return (
    <figure className="ov1157" aria-label="Answer range queries for a value that fills more than half of the range">
      <style>{`
        .ov1157 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1157 .arr { display: flex; gap: 4px; }
        .ov1157 .c { width: 26px; height: 26px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1157 .in { outline: 2px dashed var(--primary); outline-offset: 2px; animation: ov1157-pulse 3.6s ease-in-out infinite; }
        @keyframes ov1157-pulse { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1157 .q { font-size: 12px; color: var(--primary); }
        .ov1157 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1157 .in { animation: none } }
      `}</style>
      <div className="arr">{arr.map((v, i) => <span key={i} className={`c${i >= range[0] && i <= range[1] ? ' in' : ''}`}>{v}</span>)}</div>
      <div className="q">query: range 0 to 4, threshold: more than half</div>
      <div className="note">a candidate that fills most of the range is the only possible majority; check its count</div>
    </figure>
  )
}
