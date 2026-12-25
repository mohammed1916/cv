export default function OverviewVisual() {
  const bits = [1, 0, 1, 0, 1, 1]
  return (
    <figure className="ov1151" aria-label="Slide a window that holds all the ones and count the zeros inside it">
      <style>{`
        .ov1151 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: start; }
        .ov1151 .arr { position: relative; display: flex; gap: 4px; padding: 6px 0; }
        .ov1151 .b { width: 26px; height: 26px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1151 .win { position: absolute; top: 0; bottom: 0; left: 0; border: 2px dashed var(--primary); border-radius: 8px; animation: ov1151-slide 4.5s steps(3) infinite; }
        @keyframes ov1151-slide { 0% { transform: translateX(0) } 33% { transform: translateX(30px) } 66%, 100% { transform: translateX(60px) } }
        .ov1151 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1151 .win { animation: none } }
      `}</style>
      <div className="arr"><span className="win" style={{ width: 120 }} />{bits.map((b, i) => <span key={i} className="b">{b}</span>)}</div>
      <div className="note">the ones gather in one window; each zero inside it costs one swap</div>
    </figure>
  )
}
