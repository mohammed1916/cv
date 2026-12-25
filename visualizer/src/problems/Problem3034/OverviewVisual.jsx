export default function OverviewVisual() {
  const arr = [1, 2, 2, 1]
  const pattern = [1, 0, -1]
  const sign = (a, b) => (b > a ? 1 : b < a ? -1 : 0)
  const steps = arr.slice(1).map((v, i) => sign(arr[i], v))
  return (
    <div className="ov3034" role="img" aria-label="Each neighbour pair is labelled up, down or equal; subarrays whose label sequence matches the pattern are counted">
      <style>{`
        .ov3034 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3034 .row { display: flex; gap: 6px; align-items: center; }
        .ov3034 .c { width: 30px; text-align: center; padding: 5px 0; border-radius: 5px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3034 .s { width: 34px; text-align: center; font-weight: 700; color: var(--primary); animation: ov3034-s 3.2s ease-in-out infinite; }
        .ov3034 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3034-s { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3034 * { animation: none !important } }
      `}</style>
      <div className="row">{arr.map((v, i) => <div key={i} className="c">{v}</div>)}</div>
      <div className="row">{steps.map((s, i) => <div key={i} className="s">{s === 1 ? '↑' : s === -1 ? '↓' : '='}</div>)}</div>
      <div className="info">pattern {pattern.map(p => (p === 1 ? '↑' : p === -1 ? '↓' : '=')).join(' ')} means up, then flat, then down, matched across the window</div>
    </div>
  )
}
