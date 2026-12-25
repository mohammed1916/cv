export default function OverviewVisual() {
  const s = 'aeabk'
  const vowels = new Set(['a', 'e', 'i', 'o', 'u'])
  return (
    <div className="ov2947" role="img" aria-label="Mark a substring when its vowel and consonant counts match and their product divides by k">
      <style>{`
        .ov2947 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 14px; font-family: monospace; }
        .ov2947 .row { display: flex; gap: 6px; }
        .ov2947 .c { width: 26px; text-align: center; padding: 5px 0; border-radius: 5px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2947 .v { color: #d97706; font-weight: 700; }
        .ov2947 .win { position: absolute; top: -5px; bottom: -5px; border: 2px solid var(--primary); border-radius: 6px; animation: ov2947-w 4s ease-in-out infinite; }
        .ov2947 .wrap { position: relative; }
        .ov2947 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov2947-w { 0% { left: -3px; width: 52px } 100% { left: 29px; width: 84px } }
        @media (prefers-reduced-motion: reduce) { .ov2947 * { animation: none !important } }
      `}</style>
      <div className="wrap">
        <div className="row">{s.split('').map((c, i) => <div key={i} className={`c ${vowels.has(c) ? 'v' : ''}`}>{c}</div>)}</div>
        <div className="win" aria-hidden="true" />
      </div>
      <div className="info">vowels in amber; test windows where vowels = consonants and product ÷ k</div>
    </div>
  )
}
