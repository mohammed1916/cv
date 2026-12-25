export default function OverviewVisual() {
  return (
    <figure className="ov1168" aria-label="Pick the cheapest mix of wells and pipes that supplies water to every house">
      <style>{`
        .ov1168 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1168 .houses { display: flex; gap: 14px; }
        .ov1168 .h { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1168 .well { position: relative; }
        .ov1168 .well::after { content: 'well'; position: absolute; top: -16px; left: 0; right: 0; text-align: center; font-size: 10px; color: var(--primary); animation: ov1168-drop 3.6s ease-in-out infinite; }
        .ov1168 .pipe { height: 3px; width: 40px; background: var(--primary); align-self: center; animation: ov1168-flow 3.6s linear infinite; }
        @keyframes ov1168-drop { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        @keyframes ov1168-flow { 0%, 100% { opacity: .3 } 50% { opacity: 1 } }
        .ov1168 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1168 .well::after, .ov1168 .pipe { animation: none } }
      `}</style>
      <div className="houses">
        <span className="h well">1</span>
        <span className="pipe" />
        <span className="h">2</span>
        <span className="pipe" />
        <span className="h">3</span>
      </div>
      <div className="note">each house gets a well or a pipe from a connected house; the cheapest spanning mix wins</div>
    </figure>
  )
}
