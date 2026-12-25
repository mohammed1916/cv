export default function OverviewVisual() {
  const folders = [['/a', true], ['/a/b', false], ['/c', true]]
  return (
    <figure className="ov1233" aria-label="Remove any folder that sits inside another folder listed in the input">
      <style>{`
        .ov1233 { margin: 0; display: grid; gap: 6px; color: var(--text); }
        .ov1233 .f { display: flex; align-items: center; gap: 8px; font-family: ui-monospace, monospace; font-size: 13px; padding: 4px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1233 .f.drop { opacity: .35; text-decoration: line-through; }
        .ov1233 .f.keep { border-color: var(--primary); animation: ov1233-keep 3.6s ease-in-out infinite; }
        @keyframes ov1233-keep { 0%, 100% { opacity: .7 } 50% { opacity: 1 } }
        .ov1233 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1233 .f.keep { animation: none } }
      `}</style>
      {folders.map(([p, keep]) => <div key={p} className={`f ${keep ? 'keep' : 'drop'}`}>{p}</div>)}
      <div className="note">a folder is removed when its path starts with another folder's path followed by a slash</div>
    </figure>
  )
}
