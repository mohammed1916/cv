export default function OverviewVisual() {
  const words = ['apple', 'kiwi', 'lemon', 'grape']
  const ch = 'e'
  return (
    <div className="ov2942" role="img" aria-label="Scan each word and return the indices of the words that contain the target letter">
      <style>{`
        .ov2942 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2942 .w { display: flex; gap: 6px; align-items: center; }
        .ov2942 .idx { width: 18px; color: var(--text-dim); font-size: 11px; }
        .ov2942 .word { font-family: monospace; padding: 4px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2942 .hit { border-color: var(--primary); animation: ov2942-hit 3s ease-in-out infinite; }
        .ov2942 .k { color: var(--primary); font-weight: 700; }
        .ov2942 .out { color: var(--primary); font-weight: 700; font-family: monospace; }
        .ov2942 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2942-hit { 0%, 100% { box-shadow: none } 50% { box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 35%, transparent) } }
        @media (prefers-reduced-motion: reduce) { .ov2942 * { animation: none !important } }
      `}</style>
      {words.map((w, i) => {
        const has = w.includes(ch)
        return (
          <div key={w} className="w">
            <span className="idx">{i}</span>
            <span className={`word ${has ? 'hit' : ''}`}>{w.split('').map((c, j) => <span key={j} className={c === ch ? 'k' : ''}>{c}</span>)}</span>
          </div>
        )
      })}
      <div className="out">answer: [{words.map((w, i) => (w.includes(ch) ? i : null)).filter(v => v !== null).join(', ')}]</div>
      <div className="info">report indices of words containing the letter</div>
    </div>
  )
}
