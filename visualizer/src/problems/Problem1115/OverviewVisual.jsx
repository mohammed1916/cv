export default function OverviewVisual() {
  const turns = ['foo', 'bar', 'foo', 'bar']
  return (
    <figure className="ov1115" aria-label="Two threads take turns printing foo and bar">
      <style>{`
        .ov1115 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1115 .ping { display: flex; gap: 8px; }
        .ov1115 .p { padding: 6px 10px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface2); font-family: ui-monospace, monospace; opacity: .35; animation: ov1115-turn 4s steps(4) infinite; }
        .ov1115 .p:nth-child(2) { animation-delay: 1s; }
        .ov1115 .p:nth-child(3) { animation-delay: 2s; }
        .ov1115 .p:nth-child(4) { animation-delay: 3s; }
        @keyframes ov1115-turn { 0%, 24% { opacity: 1; border-color: var(--primary) } 25%, 100% { opacity: .35; border-color: var(--border) } }
        .ov1115 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1115 .p { animation: none; opacity: 1 } }
      `}</style>
      <div className="ping">{turns.map((t, i) => <span key={i} className="p">{t}</span>)}</div>
      <div className="note">thread A prints foo, thread B waits, then B prints bar; repeat n times</div>
    </figure>
  )
}
