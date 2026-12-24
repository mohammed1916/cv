// Overview visual: Vertices that reach every node. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1557-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1557-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1557-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1557-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1557-pulse 2.4s ease-in-out infinite}
.p1557-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1557-arrow{font-size:14px;color:var(--primary)}
@keyframes p1557-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1557-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1557-wrap">
  <div className="p1557-row"><div className="p1557-cell p1557-hi" style={{animation:'p1557-pulse 2s infinite'}}>0</div><span className="p1557-arrow">&rarr;</span><div className="p1557-cell">1</div><span className="p1557-arrow">&rarr;</span><div className="p1557-cell">2</div></div>
  <div className="p1557-cap">Nodes with no incoming edge must be in the starting set; they reach the rest</div>
</div>
    </>
  )
}
