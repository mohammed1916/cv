export default function OverviewVisual() {
  const queue = [['Ana', 3], ['Bo', 5], ['Cy', 2], ['Di', 4]]
  const limit = 9
  return (
    <figure className="ov1204" aria-label="Board a bus in queue order while the total weight stays within the limit; report the last passenger who boards">
      <style>{`
        .ov1204 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1204 .q { display: flex; gap: 6px; }
        .ov1204 .p { display: grid; justify-items: center; padding: 6px 8px; border-radius: 8px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1204 .p.in { border-color: var(--primary); animation: ov1204-board 4s ease-in-out infinite; }
        .ov1204 .p.in:nth-child(2) { animation-delay: .6s; }
        .ov1204 .p.in:nth-child(3) { animation-delay: 1.2s; }
        @keyframes ov1204-board { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        .ov1204 .lim { font-size: 12px; color: var(--primary); }
        .ov1204 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1204 .p.in { animation: none } }
      `}</style>
      <div className="q">{queue.map(([n, w], i) => <span key={n} className={`p${i < 2 ? ' in' : ''}`}>{n}<span>{w} kg</span></span>)}</div>
      <div className="lim">weight limit {limit}: stop at the first person who would exceed it</div>
      <div className="note">passengers board strictly in queue order; the answer is the last name that got on</div>
    </figure>
  )
}
