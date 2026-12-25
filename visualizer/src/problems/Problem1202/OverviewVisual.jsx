export default function OverviewVisual() {
  const word = ['d', 'c', 'a', 'b']
  return (
    <figure className="ov1202" aria-label="Swap letters along allowed pairs to reach the smallest possible string">
      <style>{`
        .ov1202 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1202 .row { display: flex; gap: 6px; font-family: ui-monospace, monospace; font-size: 18px; }
        .ov1202 .c { width: 26px; text-align: center; }
        .ov1202 .swap { color: var(--primary); animation: ov1202-swap 3.6s ease-in-out infinite; display: inline-block; }
        .ov1202 .swap.b { animation-delay: 1.8s; }
        @keyframes ov1202-swap { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-5px) } }
        .ov1202 .pairs { font-size: 12px; color: var(--text-dim); }
        .ov1202 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1202 .swap { animation: none } }
      `}</style>
      <div className="row">{word.map((c, i) => <span key={i} className={`c${i < 2 ? ' swap' : ''}${i === 1 ? ' b' : ''}`}>{c}</span>)}</div>
      <div className="pairs">connected positions form groups; each group can be sorted freely</div>
      <div className="note">within a connected group, the letters can be reordered in any way; sort each group and place it back</div>
    </figure>
  )
}
