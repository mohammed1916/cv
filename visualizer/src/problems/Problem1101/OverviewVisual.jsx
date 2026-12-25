export default function OverviewVisual() {
  const events = [{ t: 1, a: 'A', b: 'B' }, { t: 4, a: 'B', b: 'C' }, { t: 7, a: 'C', b: 'D' }]
  return (
    <figure className="ov1101" aria-label="Add friendship events in time order and stop at the first time everyone is connected">
      <style>{`
        .ov1101 { margin: 0; display: grid; gap: 10px; color: var(--text); }
        .ov1101 .nodes { display: flex; gap: 14px; justify-content: center; }
        .ov1101 .n { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 50%; background: var(--surface2); border: 1px solid var(--border); font-weight: 700; }
        .ov1101 .n.on { background: var(--primary); color: var(--surface2); animation: ov1101-join 4s ease-in-out infinite; }
        .ov1101 .n.on:nth-child(3) { animation-delay: .8s; }
        .ov1101 .n.on:nth-child(5) { animation-delay: 1.6s; }
        @keyframes ov1101-join { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.15) } }
        .ov1101 .log { display: flex; gap: 8px; font-size: 12px; justify-content: center; color: var(--text-dim); }
        .ov1101 .note { font-size: 12px; color: var(--text-dim); text-align: center; }
        @media (prefers-reduced-motion: reduce) { .ov1101 .n.on { animation: none } }
      `}</style>
      <div className="nodes">{['A', 'B', 'C', 'D'].map(n => <span key={n} className="n on">{n}</span>)}</div>
      <div className="log">{events.map(e => <span key={e.t}>t{e.t}: {e.a}-{e.b}</span>)}</div>
      <div className="note">the answer is the time of the last merge that joins the final group</div>
    </figure>
  )
}
