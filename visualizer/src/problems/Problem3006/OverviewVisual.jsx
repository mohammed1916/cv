export default function OverviewVisual() {
  const s = 'xabcaxbz'
  const a = 'ab'
  const hits = []
  for (let i = 0; i + a.length <= s.length; i++) if (s.startsWith(a, i)) hits.push(i)
  return (
    <div className="ov3006" role="img" aria-label="Find positions where pattern a occurs with a pattern b occurrence close enough to it">
      <style>{`
        .ov3006 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 15px; font-family: monospace; }
        .ov3006 .row { display: flex; gap: 3px; }
        .ov3006 .c { width: 20px; text-align: center; padding: 3px 0; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3006 .A { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3006-a 3.4s ease-in-out infinite; }
        .ov3006 .B { border-color: #d97706; color: #d97706; font-weight: 700; }
        .ov3006 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3006-a { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3006 * { animation: none !important } }
      `}</style>
      <div className="row">
        {s.split('').map((c, i) => {
          const inA = hits.some(h => i >= h && i < h + a.length)
          const inB = i >= 2 && i < 4
          return <div key={i} className={`c ${inA ? 'A' : ''} ${inB ? 'B' : ''}`}>{c}</div>
        })}
      </div>
      <div className="info">blue = pattern a, amber = pattern b; a is beautiful when b appears within k of it</div>
    </div>
  )
}
