export default function OverviewVisual() {
  const grid = ['a1b', 'c2a', 'b3c']
  const pat = ['a', '1']
  return (
    <div className="ov3078" role="img" aria-label="Slide a pattern across a character grid and report the first top-left position where every cell matches">
      <style>{`
        .ov3078 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 14px; font-family: monospace; }
        .ov3078 .g { display: grid; grid-template-columns: repeat(3, 28px); gap: 3px; }
        .ov3078 .c { height: 28px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3078 .win { color: var(--primary); border-color: var(--primary); font-weight: 700; animation: ov3078-w 4s ease-in-out infinite; }
        .ov3078 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3078-w { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3078 * { animation: none !important } }
      `}</style>
      <div className="g">
        {grid.flatMap((row, r) => row.split('').map((ch, c) => {
          const inWin = r === 0 && c < pat.length
          return <div key={`${r}-${c}`} className={`c ${inWin ? 'win' : ''}`}>{ch}</div>
        }))}
      </div>
      <div className="info">pattern {pat.join('')} is a window; report its top-left index</div>
    </div>
  )
}
