export default function OverviewVisual() {
  const lanes = [
    [1, 4, 7, 9],
    [1, 4, 7, 9, 11],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 11],
  ]
  return (
    <figure className="ov1206" aria-label="A skiplist: sorted values on stacked lanes, with express lanes skipping ahead">
      <style>{`
        .ov1206 { margin: 0; display: grid; gap: 6px; color: var(--text); justify-items: start; }
        .ov1206 .lane { display: flex; gap: 6px; align-items: center; font-size: 12px; }
        .ov1206 .lbl { width: 46px; color: var(--text-dim); }
        .ov1206 .n { min-width: 26px; text-align: center; padding: 3px 5px; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1206 .express .n { border-color: var(--primary); color: var(--primary); animation: ov1206-hop 3.6s ease-in-out infinite; }
        .ov1206 .express .n:nth-child(3) { animation-delay: .5s; }
        @keyframes ov1206-hop { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1206 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1206 .express .n { animation: none } }
      `}</style>
      {lanes.map((l, i) => (
        <div className={`lane${i === 0 ? ' express' : ''}`} key={i}><span className="lbl">lane {i}</span>{l.map(v => <span key={v} className="n">{v}</span>)}</div>
      ))}
      <div className="note">search starts on the top lane and drops down when the next value overshoots</div>
    </figure>
  )
}
