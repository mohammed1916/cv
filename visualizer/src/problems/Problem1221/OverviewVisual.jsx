export default function OverviewVisual() {
  const s = 'RLRRLLRLRL'.split('')
  return (
    <figure className="ov1221" aria-label="Cut a balanced string of L and R into as many balanced pieces as possible">
      <style>{`
        .ov1221 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1221 .row { display: flex; gap: 3px; font-family: ui-monospace, monospace; }
        .ov1221 .c { width: 18px; text-align: center; font-weight: 700; }
        .ov1221 .L { color: var(--primary); }
        .ov1221 .cut { margin: 0 2px; width: 2px; background: var(--text-dim); animation: ov1221-blink 3.6s ease-in-out infinite; }
        @keyframes ov1221-blink { 0%, 100% { opacity: .3 } 50% { opacity: 1 } }
        .ov1221 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1221 .cut { animation: none } }
      `}</style>
      <div className="row">{s.map((c, i) => (
        <span key={i} style={{ display: 'contents' }}>
          {(i === 2 || i === 6) && <span className="cut" />}
          <span className={`c${c === 'L' ? ' L' : ''}`}>{c}</span>
        </span>
      ))}<span className="cut" /></div>
      <div className="note">a piece is balanced when its L and R counts match; cut every time the running balance returns to zero</div>
    </figure>
  )
}
