export default function OverviewVisual() {
  const users = [3, 1, 2]
  return (
    <figure className="ov1142" aria-label="Average the number of distinct sessions per user over a 30-day window">
      <style>{`
        .ov1142 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1142 .row { display: flex; gap: 14px; align-items: flex-end; height: 90px; }
        .ov1142 .u { display: grid; justify-items: center; gap: 4px; font-size: 12px; }
        .ov1142 .stack { display: flex; flex-direction: column-reverse; gap: 3px; }
        .ov1142 .s { width: 22px; height: 12px; border-radius: 3px; background: var(--primary); animation: ov1142-drop 4s ease-in-out infinite; }
        @keyframes ov1142-drop { 0%, 100% { opacity: .4 } 50% { opacity: 1 } }
        .ov1142 .avg { font-weight: 700; color: var(--primary); }
        .ov1142 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1142 .s { animation: none } }
      `}</style>
      <div className="row">{users.map((n, i) => (
        <div className="u" key={i}><div className="stack">{Array.from({ length: n }, (_, j) => <span key={j} className="s" />)}</div><span>user {i + 1}</span></div>
      ))}</div>
      <div className="avg">total sessions divided by the number of users</div>
      <div className="note">count each user's distinct sessions, then average across users</div>
    </figure>
  )
}
