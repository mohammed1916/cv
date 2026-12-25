export default function OverviewVisual() {
  const s = 'aaaabbaaa'
  return (
    <div className="ov2981" role="img" aria-label="Find the longest block of one repeated letter that occurs at least three times in the string">
      <style>{`
        .ov2981 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 15px; font-family: monospace; }
        .ov2981 .row { display: flex; gap: 3px; }
        .ov2981 .c { width: 22px; text-align: center; padding: 4px 0; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2981 .run { color: var(--primary); border-color: var(--primary); font-weight: 700; animation: ov2981-r 3.2s ease-in-out infinite; }
        .ov2981 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov2981-r { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2981 * { animation: none !important } }
      `}</style>
      <div className="row">
        {s.split('').map((c, i) => <div key={i} className={`c ${c === 'a' && i < 4 ? 'run' : ''}`}>{c}</div>)}
      </div>
      <div className="info">a block like aaa counts; it must appear at least three times as a substring</div>
    </div>
  )
}
