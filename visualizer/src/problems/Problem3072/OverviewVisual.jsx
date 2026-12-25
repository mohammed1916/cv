export default function OverviewVisual() {
  const vals = [2, 1, 3, 2, 4]
  return (
    <div className="ov3072" role="img" aria-label="Values go to one of two arrays by comparing how many earlier values in each array are greater, for a large input">
      <style>{`
        .ov3072 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3072 .row { display: flex; gap: 6px; align-items: center; }
        .ov3072 .c { width: 30px; text-align: center; padding: 5px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3072 .cur { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3072-c 3.2s ease-in-out infinite; }
        .ov3072 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3072-c { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @media (prefers-reduced-motion: reduce) { .ov3072 * { animation: none !important } }
      `}</style>
      <div className="row">{vals.map((v, i) => <div key={i} className={`c ${i === 2 ? 'cur' : ''}`}>{v}</div>)}</div>
      <div className="info">a running count per array decides the destination; large input needs a Fenwick tree</div>
    </div>
  )
}
