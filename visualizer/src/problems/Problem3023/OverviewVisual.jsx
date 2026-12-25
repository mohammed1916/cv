export default function OverviewVisual() {
  const stream = '0110101101'
  const pattern = '101'
  return (
    <div className="ov3023" role="img" aria-label="Read an endless bit stream and report the first position where the pattern appears">
      <style>{`
        .ov3023 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 14px; font-family: monospace; }
        .ov3023 .row { display: flex; gap: 3px; }
        .ov3023 .b { width: 18px; text-align: center; padding: 3px 0; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3023 .hit { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3023-h 3.2s ease-in-out infinite; }
        .ov3023 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        .ov3023 .more { color: var(--text-dim); }
        @keyframes ov3023-h { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3023 * { animation: none !important } }
      `}</style>
      <div className="row">
        {stream.split('').map((c, i) => <div key={i} className={`b ${i >= 2 && i < 2 + pattern.length ? 'hit' : ''}`}>{c}</div>)}
        <span className="more">…</span>
      </div>
      <div className="info">pattern {pattern} first appears at index 2; you only see the stream one bit at a time</div>
    </div>
  )
}
