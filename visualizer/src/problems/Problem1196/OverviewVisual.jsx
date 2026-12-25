export default function OverviewVisual() {
  const apples = [4, 1, 3, 2, 5]
  return (
    <figure className="ov1196" aria-label="Pick the lightest apples first until the next one would exceed the basket's weight limit">
      <style>{`
        .ov1196 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1196 .row { display: flex; gap: 6px; }
        .ov1196 .a { width: 38px; height: 38px; display: grid; place-items: center; border-radius: 50%; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1196 .in { background: var(--primary); color: var(--surface2); animation: ov1196-drop 3.6s ease-in-out infinite; }
        .ov1196 .in:nth-child(2) { animation-delay: .4s; }
        .ov1196 .in:nth-child(3) { animation-delay: .8s; }
        @keyframes ov1196-drop { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        .ov1196 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1196 .in { animation: none } }
      `}</style>
      <div className="row">{apples.sort((a, b) => a - b).map((w, i) => <span key={i} className={`a${i < 3 ? ' in' : ''}`}>{w}</span>)}</div>
      <div className="note">sort by weight, add while the total stays within the limit, and count the apples that fit</div>
    </figure>
  )
}
