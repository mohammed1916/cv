export default function OverviewVisual() {
  const vals = [2, 5, 1, 4]
  const d = 3
  return (
    <div className="ov2964" role="img" aria-label="Count triples of positions whose values sum to a multiple of d">
      <style>{`
        .ov2964 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2964 .row { display: flex; gap: 6px; }
        .ov2964 .c { width: 30px; text-align: center; padding: 5px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2964 .t { display: flex; gap: 6px; align-items: center; font-family: monospace; }
        .ov2964 .hit { color: #16a34a; font-weight: 700; animation: ov2964-hit 3.2s ease-in-out infinite; }
        .ov2964 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2964-hit { 0%, 100% { opacity: 0.35 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2964 * { animation: none !important } }
      `}</style>
      <div className="row">{vals.map((v, i) => <div key={i} className="c">{v}</div>)}</div>
      <div className="t">{vals[0]} + {vals[1]} + {vals[2]} = {vals[0] + vals[1] + vals[2]} <span className="hit">{(vals[0] + vals[1] + vals[2]) % d === 0 ? '✓ multiple of ' + d : '✗'}</span></div>
      <div className="info">count triples whose sum is a multiple of {d}</div>
    </div>
  )
}
