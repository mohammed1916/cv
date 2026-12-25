export default function OverviewVisual() {
  const arr = [2, 2, 1, 1, 5, 3, 3]
  const prefix = 5
  return (
    <figure className="ov1224" aria-label="Find the longest prefix from which removing one element leaves every count equal">
      <style>{`
        .ov1224 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1224 .row { display: flex; gap: 4px; }
        .ov1224 .n { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1224 .in { border-color: var(--primary); color: var(--primary); animation: ov1224-glow 3.6s ease-in-out infinite; }
        .ov1224 .in:nth-child(3) { animation-delay: .5s; }
        @keyframes ov1224-glow { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1224 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1224 .in { animation: none } }
      `}</style>
      <div className="row">{arr.map((v, i) => <span key={i} className={`n${i < prefix ? ' in' : ''}`}>{v}</span>)}</div>
      <div className="note">grow the prefix; the counts of its values should be equal after dropping one element, so track how many values have each count</div>
    </figure>
  )
}
