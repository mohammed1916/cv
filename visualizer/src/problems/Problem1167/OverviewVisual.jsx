export default function OverviewVisual() {
  return (
    <figure className="ov1167" aria-label="Join the two shortest sticks each time, paying their combined length, until one stick remains">
      <style>{`
        .ov1167 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1167 .row { display: flex; align-items: flex-end; gap: 10px; }
        .ov1167 .s { height: 14px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 11px; display: grid; place-items: center; }
        .ov1167 .s.join { background: var(--primary); color: var(--surface2); animation: ov1167-join 3.6s ease-in-out infinite; }
        @keyframes ov1167-join { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(6px) } }
        .ov1167 .cost { font-size: 12px; color: var(--primary); }
        .ov1167 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1167 .s.join { animation: none } }
      `}</style>
      <div className="row">
        <span className="s join" style={{ width: 40 }}>2</span>
        <span className="s join" style={{ width: 50 }}>3</span>
        <span className="s" style={{ width: 70 }}>4</span>
      </div>
      <div className="cost">join 2 and 3: cost 5, leaving a stick of 5</div>
      <div className="note">always merge the two shortest; the total cost is the sum of every merge</div>
    </figure>
  )
}
