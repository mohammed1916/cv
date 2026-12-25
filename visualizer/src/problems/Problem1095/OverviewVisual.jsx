export default function OverviewVisual() {
  const heights = [1, 3, 5, 6, 4, 2]
  return (
    <figure className="ov1095" aria-label="Binary search on a mountain array to find the first target index, reading only via queries">
      <style>{`
        .ov1095 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1095 .mt { display: flex; align-items: flex-end; gap: 6px; height: 100px; }
        .ov1095 .col { width: 24px; background: var(--surface2); border: 1px solid var(--border); border-radius: 4px 4px 0 0; }
        .ov1095 .probe { outline: 2px solid var(--primary); animation: ov1095-probe 4.5s steps(3) infinite; }
        @keyframes ov1095-probe { 0% { transform: translateX(0) } 33% { transform: translateX(30px) } 66%, 100% { transform: translateX(60px) } }
        .ov1095 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1095 .probe { animation: none } }
      `}</style>
      <div className="mt">{heights.map((h, i) => <div key={i} className={`col${i === 0 ? ' probe' : ''}`} style={{ height: `${h * 14}%` }} />)}</div>
      <div className="note">a probe slides toward the peak: check the slope, then halve the search range</div>
    </figure>
  )
}
