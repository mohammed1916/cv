export default function OverviewVisual() {
  const layers = [['Course A', 'Course B'], ['Course C'], ['Course D']]
  return (
    <figure className="ov1136" aria-label="Take courses in semesters: each wave holds every course whose prerequisites are done">
      <style>{`
        .ov1136 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1136 .wave { display: flex; gap: 8px; align-items: center; }
        .ov1136 .k { padding: 4px 8px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-size: 12px; }
        .ov1136 .wave .k { animation: ov1136-open 4.5s ease-in-out infinite; }
        .ov1136 .wave:nth-child(3) .k { animation-delay: .9s; }
        .ov1136 .wave:nth-child(5) .k { animation-delay: 1.8s; }
        @keyframes ov1136-open { 0%, 100% { border-color: var(--border) } 40% { border-color: var(--primary) } }
        .ov1136 .arrow { color: var(--text-dim); font-size: 12px; }
        .ov1136 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1136 .wave .k { animation: none } }
      `}</style>
      {layers.map((l, i) => (
        <div key={i} style={{ display: 'contents' }}>
          <div className="wave">{l.map(c => <span key={c} className="k">{c}</span>)}</div>
          {i < layers.length - 1 && <span className="arrow">then</span>}
        </div>
      ))}
      <div className="note">the number of waves is the answer; courses in one wave can be taken together</div>
    </figure>
  )
}
