export default function OverviewVisual() {
  const tree = [['/', 0], ['/a', 1], ['/a/b', 2]]
  return (
    <figure className="ov1166" aria-label="Create a path only when its parent path already exists, storing a value at each path">
      <style>{`
        .ov1166 { margin: 0; display: grid; gap: 6px; color: var(--text); justify-items: start; }
        .ov1166 .p { display: flex; align-items: center; gap: 8px; font-family: ui-monospace, monospace; font-size: 13px; }
        .ov1166 .pad { width: 16px; color: var(--text-dim); }
        .ov1166 .node { padding: 2px 8px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); animation: ov1166-grow 4s ease-in-out infinite; }
        .ov1166 .p:nth-child(3) .node { animation-delay: .6s; }
        .ov1166 .p:nth-child(4) .node { animation-delay: 1.2s; }
        @keyframes ov1166-grow { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1166 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1166 .node { animation: none } }
      `}</style>
      {tree.map(([p, v], i) => <div className="p" key={p}><span className="pad">{'-'.repeat(i)}</span><span className="node">{p} = {v}</span></div>)}
      <div className="note">a create fails if the parent path is missing; a get returns the stored value or -1</div>
    </figure>
  )
}
