export default function OverviewVisual() {
  const typed = ['a', 'A', 'b', 'B', 'b']
  let changes = 0
  for (let i = 1; i < typed.length; i++) if (typed[i].toLowerCase() !== typed[i - 1].toLowerCase()) changes++
  return (
    <div className="ov3019" role="img" aria-label="Count the key changes in typing, where a shift between upper and lower case of the same letter is not a change">
      <style>{`
        .ov3019 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3019 .row { display: flex; gap: 6px; }
        .ov3019 .c { width: 30px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: monospace; }
        .ov3019 .same { color: var(--text-dim); }
        .ov3019 .chg { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3019-c 3s ease-in-out infinite; }
        .ov3019 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3019-c { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3019 * { animation: none !important } }
      `}</style>
      <div className="row">
        {typed.map((c, i) => {
          const change = i > 0 && typed[i].toLowerCase() !== typed[i - 1].toLowerCase()
          return <div key={i} className={`c ${change ? 'chg' : 'same'}`}>{c}</div>
        })}
      </div>
      <div className="info">changes counted: {changes}; case shifts do not count</div>
    </div>
  )
}
