export default function OverviewVisual() {
  const arr = [1, 3, 3, 2, 5, 4]
  const sign = (a, b) => (b > a ? 1 : b < a ? -1 : 0)
  const steps = arr.slice(1).map((v, i) => sign(arr[i], v))
  return (
    <div className="ov3036" role="img" aria-label="Count subarrays whose up, down and flat steps match a given pattern, for a large input">
      <style>{`
        .ov3036 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3036 .row { display: flex; gap: 6px; align-items: center; }
        .ov3036 .c { width: 26px; text-align: center; padding: 4px 0; border-radius: 5px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3036 .s { width: 26px; text-align: center; color: var(--primary); font-weight: 700; animation: ov3036-s 4s ease-in-out infinite; }
        .ov3036 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3036-s { 0%, 100% { opacity: 0.35 } 40%, 60% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3036 * { animation: none !important } }
      `}</style>
      <div className="row">{arr.map((v, i) => <div key={i} className="c">{v}</div>)}</div>
      <div className="row">{steps.map((s, i) => <div key={i} className="s">{s === 1 ? '↑' : s === -1 ? '↓' : '='}</div>)}</div>
      <div className="info">slide over the step labels; match each window to the pattern in linear time</div>
    </div>
  )
}
