export default function OverviewVisual() {
  const nums = [1, 2, 1, 1, 2]
  return (
    <figure className="ov1248" aria-label="Count subarrays that contain exactly a given number of odd values">
      <style>{`
        .ov1248 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1248 .row { display: flex; gap: 4px; }
        .ov1248 .n { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1248 .odd { border-color: var(--primary); color: var(--primary); }
        .ov1248 .win { outline: 2px dashed var(--primary); outline-offset: 2px; border-radius: 6px; animation: ov1248-scan 4s ease-in-out infinite; }
        @keyframes ov1248-scan { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(6px) } }
        .ov1248 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1248 .win { animation: none } }
      `}</style>
      <div className="row">{nums.map((v, i) => <span key={i} className={`n${v % 2 ? ' odd' : ''}${i >= 1 && i <= 3 ? ' win' : ''}`}>{v}</span>)}</div>
      <div className="note">a running count of odd values turns the question into counting earlier running counts that are exactly k lower</div>
    </figure>
  )
}
