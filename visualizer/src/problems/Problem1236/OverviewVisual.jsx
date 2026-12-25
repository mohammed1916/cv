export default function OverviewVisual() {
  const links = [['home', 'news'], ['news', 'sports'], ['home', 'blog'], ['blog', 'other.org']]
  return (
    <figure className="ov1236" aria-label="Crawl pages reachable from a start page, following only links on the same host">
      <style>{`
        .ov1236 { margin: 0; display: grid; gap: 6px; color: var(--text); justify-items: center; }
        .ov1236 .lk { display: flex; gap: 8px; align-items: center; font-size: 12px; font-family: ui-monospace, monospace; }
        .ov1236 .pg { padding: 3px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1236 .same .pg { border-color: var(--primary); }
        .ov1236 .arrow { color: var(--text-dim); animation: ov1236-go 3.4s ease-in-out infinite; }
        @keyframes ov1236-go { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(3px) } }
        .ov1236 .x { color: var(--text-dim); opacity: .5; text-decoration: line-through; }
        .ov1236 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1236 .arrow { animation: none } }
      `}</style>
      {links.map(([a, b], i) => {
        const external = b.includes('.org')
        return (
          <div key={i} className={`lk${external ? '' : ' same'}`}>
            <span className="pg">{a}</span><span className="arrow">→</span><span className={`pg${external ? ' x' : ''}`}>{b}</span>
          </div>
        )
      })}
      <div className="note">only links whose host matches the start page are followed; the rest are skipped</div>
    </figure>
  )
}
