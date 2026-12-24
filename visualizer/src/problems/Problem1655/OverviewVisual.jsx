// Overview visual: Assign values to demand. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1655-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1655-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1655-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1655-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1655-pulse 2.4s ease-in-out infinite}
.p1655-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1655-arrow{font-size:14px;color:var(--primary)}
@keyframes p1655-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1655-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1655-wrap">
  <div className="p1655-row"><div className="p1655-cell">customer wants 3</div><span className="p1655-arrow">&larr; one value</span><div className="p1655-cell p1655-hi">value 5</div></div>
  <div className="p1655-cap">Each customer must get their full quantity from a single value</div>
</div>
    </>
  )
}
