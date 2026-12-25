export default function OverviewVisual() {
  const a = [[1, 4], [6, 9]]
  const b = [[2, 5], [7, 10]]
  return (
    <figure className="ov1229" aria-label="Find the earliest overlap between two people's free slots that lasts long enough">
      <style>{`
        .ov1229 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1229 .tl { position: relative; height: 22px; background: var(--surface2); border-radius: 6px; border: 1px solid var(--border); }
        .ov1229 .seg { position: absolute; top: 2px; bottom: 2px; border-radius: 4px; background: var(--text-dim); opacity: .6; }
        .ov1229 .ov { position: absolute; top: 0; bottom: 0; background: var(--primary); opacity: .7; border-radius: 4px; animation: ov1229-pulse 3.4s ease-in-out infinite; }
        @keyframes ov1229-pulse { 0%, 100% { opacity: .4 } 50% { opacity: .9 } }
        .ov1229 .lbl { font-size: 11px; color: var(--text-dim); }
        .ov1229 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1229 .ov { animation: none } }
      `}</style>
      <div className="lbl">person A</div>
      <div className="tl">{a.map(([s, e]) => <span key={s} className="seg" style={{ left: `${s * 9}%`, width: `${(e - s) * 9}%` }} />)}</div>
      <div className="lbl">person B</div>
      <div className="tl">{b.map(([s, e]) => <span key={s} className="seg" style={{ left: `${s * 9}%`, width: `${(e - s) * 9}%` }} />)}<span className="ov" style={{ left: '18%', width: '18%' }} /></div>
      <div className="note">the shaded window is a slot both are free for; pick the earliest one that fits the duration</div>
    </figure>
  )
}
