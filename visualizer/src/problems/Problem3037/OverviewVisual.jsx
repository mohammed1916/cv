export default function OverviewVisual() {
  const stream = '1100110101'
  const pattern = '0101'
  return (
    <div className="ov3037" role="img" aria-label="Scan an endless bit stream and report the first position where a longer pattern appears">
      <style>{`
        .ov3037 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 14px; font-family: monospace; }
        .ov3037 .row { display: flex; gap: 3px; }
        .ov3037 .b { width: 18px; text-align: center; padding: 3px 0; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3037 .hit { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3037-h 3.6s ease-in-out infinite; }
        .ov3037 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3037-h { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3037 * { animation: none !important } }
      `}</style>
      <div className="row">
        {stream.split('').map((c, i) => <div key={i} className={`b ${i >= 6 && i < 6 + pattern.length ? 'hit' : ''}`}>{c}</div>)}
      </div>
      <div className="info">a length-{pattern.length} pattern {pattern} first matches at index 6; use a rolling check</div>
    </div>
  )
}
