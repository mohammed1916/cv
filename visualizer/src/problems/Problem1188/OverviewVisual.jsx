export default function OverviewVisual() {
  return (
    <figure className="ov1188" aria-label="A bounded queue where producers wait when full and consumers wait when empty">
      <style>{`
        .ov1188 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1188 .row { display: flex; align-items: center; gap: 10px; }
        .ov1188 .who { font-size: 12px; padding: 6px 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface2); }
        .ov1188 .q { display: flex; gap: 4px; padding: 6px; border: 2px solid var(--border); border-radius: 8px; }
        .ov1188 .slot { width: 26px; height: 26px; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1188 .slot.full { background: var(--primary); animation: ov1188-fill 4s ease-in-out infinite; }
        .ov1188 .slot.full:nth-child(2) { animation-delay: .3s; }
        .ov1188 .slot.full:nth-child(3) { animation-delay: .6s; }
        @keyframes ov1188-fill { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1188 .arrow { color: var(--text-dim); }
        .ov1188 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1188 .slot.full { animation: none } }
      `}</style>
      <div className="row"><span className="who">producer waits when full</span><span className="arrow">→</span>
        <div className="q"><span className="slot full" /><span className="slot full" /><span className="slot full" /></div>
        <span className="arrow">→</span><span className="who">consumer waits when empty</span></div>
      <div className="note">one lock guards the queue and two conditions wake the waiting threads</div>
    </figure>
  )
}
