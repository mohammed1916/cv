export default function OverviewVisual() {
  return (
    <figure className="ov1083" aria-label="Keep buyers in the first group who are missing from the second group">
      <style>{`
        .ov1083 { margin: 0; display: grid; gap: 10px; color: var(--text); }
        .ov1083 .sets { display: flex; align-items: center; gap: 10px; }
        .ov1083 .set { flex: 1; min-height: 70px; border: 2px solid var(--border); border-radius: 999px; padding: 10px; display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; font-size: 12px; }
        .ov1083 .set.a { border-color: var(--primary); }
        .ov1083 .who { padding: 2px 6px; border-radius: 999px; background: var(--surface2); }
        .ov1083 .keep { outline: 2px solid var(--primary); animation: ov1083-blink 4s ease-in-out infinite; }
        @keyframes ov1083-blink { 0%, 100% { outline-color: transparent } 50% { outline-color: var(--primary) } }
        .ov1083 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1083 .keep { animation: none; outline-color: var(--primary) } }
      `}</style>
      <div className="sets">
        <div className="set a"><span className="who keep">B1</span><span className="who">B2</span><span className="who keep">B3</span></div>
        <div className="set"><span className="who">B2</span></div>
      </div>
      <div className="note">left: bought the first item; right: bought the second item; keep only the left-only buyers</div>
    </figure>
  )
}
