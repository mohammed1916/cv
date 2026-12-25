export default function OverviewVisual() {
  const s = 'abxxbaxxab'
  return (
    <div className="ov3008" role="img" aria-label="Find starting positions where pattern a is followed closely by pattern b, using fast string matching on a long text">
      <style>{`
        .ov3008 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 15px; font-family: monospace; }
        .ov3008 .row { display: flex; gap: 2px; }
        .ov3008 .c { width: 20px; text-align: center; padding: 3px 0; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3008 .mark { color: var(--primary); font-weight: 700; animation: ov3008-m 3.2s ease-in-out infinite; }
        .ov3008 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3008-m { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3008 * { animation: none !important } }
      `}</style>
      <div className="row">{s.split('').map((c, i) => <div key={i} className={`c ${i === 0 || i === 4 ? 'mark' : ''}`}>{c}</div>)}</div>
      <div className="info">long text: precompute where each pattern starts, then pair nearby hits</div>
    </div>
  )
}
