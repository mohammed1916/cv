export default function OverviewVisual() {
  const scores = [91, 88, 95, 70, 84, 99, 62]
  const best = [...scores].sort((a, b) => b - a).slice(0, 5)
  return (
    <figure className="ov1086" aria-label="Group scores by student, keep the five highest and average them">
      <style>{`
        .ov1086 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1086 .row { display: flex; gap: 6px; flex-wrap: wrap; }
        .ov1086 .s { min-width: 36px; padding: 4px 6px; text-align: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-size: 12px; }
        .ov1086 .top { border-color: var(--primary); color: var(--primary); animation: ov1086-keep 4s ease-in-out infinite; }
        .ov1086 .top:nth-child(2) { animation-delay: .3s; }
        .ov1086 .top:nth-child(3) { animation-delay: .6s; }
        @keyframes ov1086-keep { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1086 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1086 .top { animation: none } }
      `}</style>
      <div className="row">{scores.map((v, i) => <span key={i} className={`s${best.includes(v) ? ' top' : ''}`}>{v}</span>)}</div>
      <div className="note">one student's scores; the five highest are averaged and rounded down</div>
    </figure>
  )
}
