export default function OverviewVisual() {
  const letters = 'abcabd'.split('')
  return (
    <figure className="ov1100" aria-label="Slide a window of length K across the string and count windows with no repeated letters">
      <style>{`
        .ov1100 { margin: 0; display: grid; gap: 10px; color: var(--text); }
        .ov1100 .strip { position: relative; display: flex; gap: 4px; }
        .ov1100 .ch { width: 28px; height: 30px; display: grid; place-items: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-family: ui-monospace, monospace; }
        .ov1100 .win { position: absolute; top: -6px; bottom: -6px; left: -4px; border: 2px solid var(--primary); border-radius: 8px; animation: ov1100-slide 5s steps(4) infinite; }
        @keyframes ov1100-slide { 0% { transform: translateX(0) } 25% { transform: translateX(32px) } 50% { transform: translateX(64px) } 75%, 100% { transform: translateX(96px) } }
        .ov1100 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1100 .win { animation: none } }
      `}</style>
      <div className="strip"><span className="win" style={{ width: 92 }} />{letters.map((c, i) => <span key={i} className="ch">{c}</span>)}</div>
      <div className="note">a window of length K is valid when all of its letters are different</div>
    </figure>
  )
}
