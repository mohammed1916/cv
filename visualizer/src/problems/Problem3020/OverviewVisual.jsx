export default function OverviewVisual() {
  const chain = [2, 4, 16]
  return (
    <div className="ov3020" role="img" aria-label="Find the largest subset that forms a power chain: one value, its square, its fourth power and so on">
      <style>{`
        .ov3020 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3020 .row { display: flex; gap: 8px; align-items: center; }
        .ov3020 .c { padding: 6px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: monospace; }
        .ov3020 .pick { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3020-p 3.2s ease-in-out infinite; }
        .ov3020 .arr { color: var(--text-dim); }
        .ov3020 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3020-p { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3020 * { animation: none !important } }
      `}</style>
      <div className="row">
        {chain.map((v, i) => [
          <span key={v} className={`c pick`} style={{ animationDelay: `${i * 0.3}s` }}>{v}</span>,
          i < chain.length - 1 ? <span key={`a${v}`} className="arr">→ square →</span> : null,
        ])}
      </div>
      <div className="info">a chain doubles the exponent each step; keep the longest one</div>
    </div>
  )
}
