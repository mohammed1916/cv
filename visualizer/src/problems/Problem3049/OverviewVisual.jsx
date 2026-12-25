export default function OverviewVisual() {
  const secs = Array.from({ length: 8 }, (_, i) => i + 1)
  return (
    <div className="ov3049" role="img" aria-label="Binary search on the second, checking whether every index can be marked by then, for a larger input">
      <style>{`
        .ov3049 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3049 .row { display: flex; gap: 5px; }
        .ov3049 .s { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3049 .lo { border-color: #0ea5e9; }
        .ov3049 .hi { border-color: #f59e0b; }
        .ov3049 .mid { background: color-mix(in srgb, var(--primary) 30%, transparent); border-color: var(--primary); animation: ov3049-m 3s ease-in-out infinite; }
        .ov3049 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3049-m { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3049 * { animation: none !important } }
      `}</style>
      <div className="row">
        {secs.map(s => <div key={s} className={`s ${s === 1 ? 'lo' : ''} ${s === 8 ? 'hi' : ''} ${s === 4 ? 'mid' : ''}`}>{s}</div>)}
      </div>
      <div className="info">halve the range of seconds: test the middle, keep the half that works</div>
    </div>
  )
}
