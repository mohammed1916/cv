export default function OverviewVisual() {
  const a = [1, 2, 2, 3]
  const b = [2, 3, 4, 4]
  return (
    <div className="ov3002" role="img" aria-label="Remove half of each array, then keep the largest number of distinct values in the combined set">
      <style>{`
        .ov3002 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3002 .row { display: flex; gap: 6px; }
        .ov3002 .c { width: 30px; text-align: center; padding: 5px 0; border-radius: 5px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3002 .gone { opacity: 0.3; text-decoration: line-through; animation: ov3002-g 3.6s ease-in-out infinite; }
        .ov3002 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3002-g { 0%, 100% { opacity: 0.2 } 50% { opacity: 0.6 } }
        @media (prefers-reduced-motion: reduce) { .ov3002 * { animation: none !important } }
      `}</style>
      <div className="row">{a.map((v, i) => <div key={i} className={`c ${i < 2 ? 'gone' : ''}`}>{v}</div>)}</div>
      <div className="row">{b.map((v, i) => <div key={i} className={`c ${i < 2 ? 'gone' : ''}`}>{v}</div>)}</div>
      <div className="info">faded values are removed; the kept distinct values are counted across both arrays</div>
    </div>
  )
}
