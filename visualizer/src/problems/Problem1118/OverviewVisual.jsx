export default function OverviewVisual() {
  const cells = Array.from({ length: 28 }, (_, i) => i + 1)
  return (
    <figure className="ov1118" aria-label="Count the days of a month, adding one day in February of a leap year">
      <style>{`
        .ov1118 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1118 .grid { display: grid; grid-template-columns: repeat(7, 22px); gap: 3px; }
        .ov1118 .d { width: 22px; height: 18px; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 10px; display: grid; place-items: center; }
        .ov1118 .extra { border-color: var(--primary); color: var(--primary); animation: ov1118-blink 3s ease-in-out infinite; }
        @keyframes ov1118-blink { 0%, 100% { opacity: .4 } 50% { opacity: 1 } }
        .ov1118 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1118 .extra { animation: none } }
      `}</style>
      <div className="grid">{[...cells, 29].map(d => <span key={d} className={`d${d === 29 ? ' extra' : ''}`}>{d}</span>)}</div>
      <div className="note">most months are fixed; February gains one day in a leap year</div>
    </figure>
  )
}
