export default function OverviewVisual() {
  const s = 'abcd'
  const t = 'bcdf'
  return (
    <figure className="ov1208" aria-label="Slide a window over two strings, growing it while the total character cost stays within the budget">
      <style>{`
        .ov1208 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1208 .row { display: flex; gap: 4px; font-family: ui-monospace, monospace; }
        .ov1208 .c { width: 26px; height: 26px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1208 .in { border-color: var(--primary); color: var(--primary); animation: ov1208-win 3.6s ease-in-out infinite; }
        @keyframes ov1208-win { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1208 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1208 .in { animation: none } }
      `}</style>
      <div className="row">{s.split('').map((c, i) => <span key={i} className={`c${i >= 1 && i <= 2 ? ' in' : ''}`}>{c}</span>)}</div>
      <div className="row">{t.split('').map((c, i) => <span key={i} className={`c${i >= 0 && i <= 1 ? ' in' : ''}`}>{c}</span>)}</div>
      <div className="note">the window grows while the cost of changing one string into the other stays within the budget</div>
    </figure>
  )
}
