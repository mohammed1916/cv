export default function OverviewVisual() {
  const orders = [['O1', 'immediate'], ['O2', 'scheduled'], ['O3', 'immediate'], ['O4', 'scheduled']]
  return (
    <figure className="ov1173" aria-label="Find the share of first orders that are immediate, as a percentage">
      <style>{`
        .ov1173 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1173 .row { display: flex; gap: 6px; }
        .ov1173 .o { width: 56px; padding: 6px 0; text-align: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 11px; }
        .ov1173 .o.imm { border-color: var(--primary); color: var(--primary); animation: ov1173-tick 3.4s ease-in-out infinite; }
        .ov1173 .o.imm:nth-child(3) { animation-delay: .8s; }
        @keyframes ov1173-tick { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        .ov1173 .pct { font-weight: 700; color: var(--primary); }
        .ov1173 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1173 .o.imm { animation: none } }
      `}</style>
      <div className="row">{orders.map(([id, kind]) => <span key={id} className={`o${kind === 'immediate' ? ' imm' : ''}`}>{id}</span>)}</div>
      <div className="pct">immediate first orders / all first orders x 100</div>
      <div className="note">only each customer's first order counts; the result is rounded to two decimals</div>
    </figure>
  )
}
