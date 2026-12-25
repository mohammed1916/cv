export default function OverviewVisual() {
  const arr = [5, 9, 4, 7]
  return (
    <div className="ov3012" role="img" aria-label="Pick two values, replace them with their remainder, and remove the pair until only a few remain">
      <style>{`
        .ov3012 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3012 .row { display: flex; gap: 6px; }
        .ov3012 .c { width: 32px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3012 .pick { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3012-p 3.2s ease-in-out infinite; }
        .ov3012 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3012-p { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @media (prefers-reduced-motion: reduce) { .ov3012 * { animation: none !important } }
      `}</style>
      <div className="row">{arr.map((v, i) => <div key={i} className={`c ${i < 2 ? 'pick' : ''}`}>{v}</div>)}</div>
      <div className="info">a pair of values leaves one remainder behind; keep reducing to the smallest length</div>
    </div>
  )
}
