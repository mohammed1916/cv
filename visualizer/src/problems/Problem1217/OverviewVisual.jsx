export default function OverviewVisual() {
  const chips = [1, 2, 3, 4, 5]
  return (
    <figure className="ov1217" aria-label="Move every chip to one position: moving two steps is free, moving one step costs one">
      <style>{`
        .ov1217 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1217 .row { display: flex; gap: 6px; }
        .ov1217 .c { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 50%; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1217 .even { border-color: var(--primary); color: var(--primary); animation: ov1217-hop 3.6s ease-in-out infinite; }
        @keyframes ov1217-hop { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-6px) } }
        .ov1217 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1217 .even { animation: none } }
      `}</style>
      <div className="row">{chips.map(p => <span key={p} className={`c${p % 2 === 0 ? ' even' : ''}`}>{p}</span>)}</div>
      <div className="note">chips on the same parity group can gather for free; the cost is the smaller group that crosses over</div>
    </figure>
  )
}
