export default function OverviewVisual() {
  const s = 'abcabc'
  const cuts = [2, 4]
  const pieces = []
  let start = 0
  for (const c of [...cuts, s.length]) { pieces.push(s.slice(start, c)); start = c }
  return (
    <div className="ov2911" role="img" aria-label="A string is cut into pieces, and each piece is checked for a repeating mirror pattern">
      <style>{`
        .ov2911 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 15px; }
        .ov2911 .row { display: flex; gap: 6px; align-items: center; }
        .ov2911 .ch { width: 24px; text-align: center; font-family: monospace; }
        .ov2911 .piece { display: flex; gap: 2px; padding: 4px 6px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); animation: ov2911-glow 4s ease-in-out infinite; }
        .ov2911 .piece:nth-child(3) { animation-delay: 0.8s; }
        .ov2911 .cut { width: 2px; height: 28px; background: #dc2626; animation: ov2911-cut 4s ease-in-out infinite; }
        .ov2911 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2911-glow { 0%, 100% { border-color: var(--border) } 50% { border-color: var(--primary) } }
        @keyframes ov2911-cut { 0%, 100% { opacity: 0.3 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2911 * { animation: none !important } }
      `}</style>
      <div className="row">
        {pieces.map((p, i) => [
          <div key={`p${i}`} className="piece">{p.split('').map((c, j) => <span key={j} className="ch">{c}</span>)}</div>,
          i < pieces.length - 1 ? <div key={`c${i}`} className="cut" aria-hidden="true" /> : null,
        ])}
      </div>
      <div className="info">cut into k pieces; count the letter changes each needs</div>
    </div>
  )
}
