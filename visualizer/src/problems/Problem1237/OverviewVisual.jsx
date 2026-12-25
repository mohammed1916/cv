export default function OverviewVisual() {
  const pairs = [[1, 3], [2, 2], [3, 1]]
  return (
    <figure className="ov1237" aria-label="Use a comparison oracle to find every pair of positive integers that gives the target value">
      <style>{`
        .ov1237 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1237 .box { padding: 8px 12px; border-radius: 10px; border: 2px dashed var(--primary); font-family: ui-monospace, monospace; font-size: 13px; animation: ov1237-probe 3.6s ease-in-out infinite; }
        @keyframes ov1237-probe { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.04) } }
        .ov1237 .list { display: flex; gap: 6px; }
        .ov1237 .p { padding: 3px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: ui-monospace, monospace; font-size: 12px; }
        .ov1237 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1237 .box { animation: none } }
      `}</style>
      <div className="box">f(x, y) = ? (hidden)</div>
      <div className="note">only ask whether f(x, y) is above or below z; compare along a staircase to find every pair</div>
      <div className="list">{pairs.map(([x, y]) => <span key={`${x}${y}`} className="p">({x},{y})</span>)}</div>
    </figure>
  )
}
