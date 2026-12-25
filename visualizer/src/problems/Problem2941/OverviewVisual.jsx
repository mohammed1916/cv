export default function OverviewVisual() {
  const vals = [6, 4, 8, 2]
  return (
    <div className="ov2941" role="img" aria-label="Each subarray is scored from its sum and its gcd; the best allowed subarray wins">
      <style>{`
        .ov2941 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2941 .row { display: flex; gap: 6px; }
        .ov2941 .c { width: 34px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2941 .sub { position: absolute; top: -8px; height: 36px; border: 2px solid var(--primary); border-radius: 8px; animation: ov2941-span 5s ease-in-out infinite; }
        .ov2941 .wrap { position: relative; }
        .ov2941 .score { color: var(--primary); font-weight: 700; font-size: 12px; }
        .ov2941 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2941-span { 0% { left: -4px; width: 40px } 50% { left: -4px; width: 110px } 100% { left: 66px; width: 70px } }
        @media (prefers-reduced-motion: reduce) { .ov2941 * { animation: none !important } }
      `}</style>
      <div className="wrap">
        <div className="row">{vals.map((v, i) => <div key={i} className="c">{v}</div>)}</div>
        <div className="sub" aria-hidden="true" />
      </div>
      <div className="score">score from the window's sum and gcd</div>
      <div className="info">slide a bracket across subarrays that meet the length rule</div>
    </div>
  )
}
