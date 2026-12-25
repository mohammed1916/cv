export default function OverviewVisual() {
  const word = 'abac'
  const k = 2
  const rounds = [word, word.slice(k) + word.slice(0, k), word.slice(2 * k) + word.slice(0, 2 * k)]
  return (
    <div className="ov3029" role="img" aria-label="Every step removes a fixed count from the front and appends the same letters to the back; find when the word returns to its start">
      <style>{`
        .ov3029 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 14px; font-family: monospace; }
        .ov3029 .row { display: flex; gap: 6px; align-items: center; }
        .ov3029 .c { width: 22px; text-align: center; padding: 4px 0; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3029 .cut { color: #dc2626; }
        .ov3029 .step { width: 58px; color: var(--text-dim); font-size: 11px; }
        .ov3029 .back { color: var(--primary); font-weight: 700; animation: ov3029-b 3.6s ease-in-out infinite; }
        .ov3029 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3029-b { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3029 * { animation: none !important } }
      `}</style>
      {rounds.map((r, s) => (
        <div key={s} className="row">
          <span className="step">step {s}</span>
          {r.split('').map((c, i) => <span key={i} className={`c ${s > 0 && i >= r.length - k ? 'cut' : ''} ${s === 2 ? 'back' : ''}`}>{c}</span>)}
        </div>
      ))}
      <div className="info">the word returns to its start: fewest steps in a loop</div>
    </div>
  )
}
