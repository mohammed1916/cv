// Overview visual: Drivers joined versus working by month. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1645-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1645-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1645-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1645-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1645-pulse 2.4s ease-in-out infinite}
.p1645-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1645-arrow{font-size:14px;color:var(--primary)}
@keyframes p1645-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1645-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1645-wrap">
  <div className="p1645-row"><div className="p1645-cell">Jan joined 4</div><div className="p1645-cell p1645-hi">working 2</div></div>
  <div className="p1645-cap">For each month of 2020, compare the joined count with the working count</div>
</div>
    </>
  )
}
