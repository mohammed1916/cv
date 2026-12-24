// Overview visual: Unhappy friends. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1583-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1583-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1583-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1583-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1583-pulse 2.4s ease-in-out infinite}
.p1583-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1583-arrow{font-size:14px;color:var(--primary)}
@keyframes p1583-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1583-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1583-wrap">
  <div className="p1583-row"><div className="p1583-cell">Ann paired with Bo</div><span className="p1583-cell p1583-hi">Ann prefers Cy</span></div>
  <div className="p1583-cap">A friend is unhappy when someone they prefer would also prefer them</div>
</div>
    </>
  )
}
