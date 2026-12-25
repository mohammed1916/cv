export default function OverviewVisual() {
  const chunks = [['ab'], ['c'], ['ab']]
  return (
    <figure className="ov1147" aria-label="Cut a string into chunks so the chunk sequence reads the same forward and backward, with as many chunks as possible">
      <style>{`
        .ov1147 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1147 .row { display: flex; gap: 0; align-items: center; }
        .ov1147 .ch { padding: 4px 8px; border: 1px solid var(--border); background: var(--surface2); font-family: ui-monospace, monospace; }
        .ov1147 .ch:first-child { border-radius: 6px 0 0 6px; }
        .ov1147 .ch:last-child { border-radius: 0 6px 6px 0; }
        .ov1147 .mirror .ch { border-color: var(--primary); color: var(--primary); animation: ov1147-mirror 4s ease-in-out infinite; }
        .ov1147 .mirror .ch:nth-child(3) { animation-delay: .6s; }
        @keyframes ov1147-mirror { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1147 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1147 .mirror .ch { animation: none } }
      `}</style>
      <div className="row mirror">{chunks.map(([t], i) => <span key={i} className="ch">{t}</span>)}</div>
      <div className="note">the first and last chunks must match, and so on inwards; the middle may be one chunk</div>
    </figure>
  )
}
