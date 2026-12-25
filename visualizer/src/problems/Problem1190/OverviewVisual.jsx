export default function OverviewVisual() {
  const chars = '(ab(cd)e)'.split('')
  return (
    <figure className="ov1190" aria-label="Reverse the letters inside the innermost bracket pair first, then work outward">
      <style>{`
        .ov1190 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1190 .row { display: flex; gap: 2px; font-family: ui-monospace, monospace; font-size: 18px; }
        .ov1190 .in { color: var(--primary); animation: ov1190-flip 4s ease-in-out infinite; display: inline-block; }
        .ov1190 .in.b { animation-delay: .8s; }
        @keyframes ov1190-flip { 0%, 30% { transform: scaleX(1) } 60%, 100% { transform: scaleX(-1) } }
        .ov1190 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1190 .in { animation: none } }
      `}</style>
      <div className="row">{chars.map((c, i) => <span key={i} className={i >= 3 && i <= 4 ? 'in b' : (i > 0 && i < 7 ? 'in' : '')}>{c}</span>)}</div>
      <div className="note">each pair of brackets flips the letters inside it; the brackets themselves disappear</div>
    </figure>
  )
}
