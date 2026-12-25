export default function OverviewVisual() {
  const s = 'abcaba'
  const query = [0, 5]
  return (
    <div className="ov2955" role="img" aria-label="For a query range, count substrings whose first and last letters match">
      <style>{`
        .ov2955 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 15px; font-family: monospace; }
        .ov2955 .row { display: flex; gap: 4px; }
        .ov2955 .c { width: 24px; text-align: center; padding: 4px 0; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2955 .in { border-color: var(--primary); }
        .ov2955 .ends { color: var(--primary); font-weight: 700; animation: ov2955-blink 2.8s ease-in-out infinite; }
        .ov2955 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov2955-blink { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2955 * { animation: none !important } }
      `}</style>
      <div className="row">
        {s.split('').map((c, i) => <div key={i} className={`c ${i >= query[0] && i <= query[1] ? 'in' : ''} ${i === query[0] || i === query[1] ? 'ends' : ''}`}>{c}</div>)}
      </div>
      <div className="info">query range highlighted; equal first and last letters count</div>
    </div>
  )
}
