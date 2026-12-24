// Overview visual: Subarrays with odd sum. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1524-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1524-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1524-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1524-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1524-pulse 2.4s ease-in-out infinite}
.p1524-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1524-arrow{font-size:14px;color:var(--primary)}
@keyframes p1524-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1524-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1524-wrap">
  <div className="p1524-row">{[1,2,3].map((v,i)=><div key={i} className="p1524-cell">{v}</div>)}</div>
  <div className="p1524-row"><span className="p1524-cell p1524-hi">prefix parity flips</span></div>
  <div className="p1524-cap">A subarray is odd when its two prefix sums differ in parity</div>
</div>
    </>
  )
}
