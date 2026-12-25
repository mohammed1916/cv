export default function OverviewVisual() {
  const rows = [
    { lv: 0, nodes: [1] },
    { lv: 1, nodes: [3, 2] },
    { lv: 2, nodes: [4, 5, 6, 7] },
  ]
  return (
    <figure className="ov1104" aria-label="Rows alternate direction in a zigzag labelled tree; follow the path to a label">
      <style>{`
        .ov1104 { margin: 0; display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov1104 .lvl { display: flex; gap: 10px; }
        .ov1104 .n { width: 30px; height: 30px; display: grid; place-items: center; border-radius: 50%; border: 1px solid var(--border); background: var(--surface2); font-size: 13px; }
        .ov1104 .n.hit { border-color: var(--primary); color: var(--primary); animation: ov1104-blink 3s ease-in-out infinite; }
        @keyframes ov1104-blink { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.12) } }
        .ov1104 .dir { font-size: 11px; color: var(--text-dim); }
        .ov1104 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1104 .n.hit { animation: none } }
      `}</style>
      {rows.map(r => (
        <div className="lvl" key={r.lv}>{r.nodes.map(n => <span key={n} className={`n${n === 3 || n === 6 ? ' hit' : ''}`}>{n}</span>)}</div>
      ))}
      <div className="dir">odd rows run right to left, even rows left to right</div>
      <div className="note">walk down the path to the label; its parent is found by mirroring the row</div>
    </figure>
  )
}
