export default function OverviewVisual() {
  const days = [['D1', 2], ['D2', 0], ['D3', 3]]
  return (
    <figure className="ov1113" aria-label="Count reported posts per day inside a date window">
      <style>{`
        .ov1113 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1113 .d { display: grid; grid-template-columns: 36px 1fr; align-items: center; gap: 8px; font-size: 13px; }
        .ov1113 .icons { display: flex; gap: 4px; min-height: 22px; }
        .ov1113 .flag { font-size: 16px; animation: ov1113-drop 3s ease-in-out infinite; }
        .ov1113 .flag:nth-child(2) { animation-delay: .5s; }
        @keyframes ov1113-drop { 0%, 100% { transform: translateY(-3px); opacity: .5 } 50% { transform: translateY(2px); opacity: 1 } }
        .ov1113 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1113 .flag { animation: none } }
      `}</style>
      {days.map(([d, n]) => (
        <div className="d" key={d}><span>{d}</span><div className="icons">{Array.from({ length: n }, (_, i) => <span key={i} className="flag">!</span>)}</div></div>
      ))}
      <div className="note">each report is counted on the day it was made, only inside the window</div>
    </figure>
  )
}
