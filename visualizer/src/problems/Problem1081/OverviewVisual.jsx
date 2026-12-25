export default function OverviewVisual() {
  const letters = ['b', 'c', 'a', 'b', 'c']
  return (
    <figure className="ov1081" aria-label="Keep each letter once, choosing the smallest order with a stack">
      <style>{`
        .ov1081 { margin: 0; display: grid; gap: 10px; color: var(--text); }
        .ov1081 .row { display: flex; gap: 6px; }
        .ov1081 .l { width: 32px; height: 32px; display: grid; place-items: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-weight: 700; }
        .ov1081 .l.pop { animation: ov1081-drop 3.6s ease-in-out infinite; border-color: var(--primary); }
        .ov1081 .out { color: var(--primary); }
        @keyframes ov1081-drop { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(6px) } }
        .ov1081 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1081 .l.pop { animation: none } }
      `}</style>
      <div className="row">{letters.map((c, i) => <span key={i} className={`l${i === 2 ? ' pop' : ''}`}>{c}</span>)}</div>
      <div className="row out"><span className="l">a</span><span className="l">b</span><span className="l">c</span></div>
      <div className="note">a smaller letter can replace a larger one that appears again later</div>
    </figure>
  )
}
