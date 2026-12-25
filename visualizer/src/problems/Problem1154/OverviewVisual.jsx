export default function OverviewVisual() {
  const months = [31, 28, 31, 30, 31, 30, 31]
  return (
    <figure className="ov1154" aria-label="Add the days of each earlier month to the day of the month to get the day of the year">
      <style>{`
        .ov1154 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1154 .row { display: flex; gap: 4px; }
        .ov1154 .m { width: 34px; padding: 4px 0; text-align: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 11px; }
        .ov1154 .m.add { border-color: var(--primary); color: var(--primary); animation: ov1154-add 3.6s ease-in-out infinite; }
        .ov1154 .m.add:nth-child(3) { animation-delay: .6s; }
        @keyframes ov1154-add { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1154 .sum { font-weight: 700; color: var(--primary); }
        .ov1154 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1154 .m.add { animation: none } }
      `}</style>
      <div className="row">{months.map((d, i) => <span key={i} className={`m${i < 3 ? ' add' : ''}`}>{d}</span>)}</div>
      <div className="sum">the day count of earlier months plus the day of the month</div>
      <div className="note">the year's February length depends on whether it is a leap year</div>
    </figure>
  )
}
