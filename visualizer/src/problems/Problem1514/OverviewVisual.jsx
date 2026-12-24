// Overview visual: Best chance of a path. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1514-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1514-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1514-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1514-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1514-pulse 2.4s ease-in-out infinite}
.p1514-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1514-arrow{font-size:14px;color:var(--primary)}
@keyframes p1514-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1514-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1514-wrap">
  <div className="p1514-row"><div className="p1514-cell">start</div><span className="p1514-cell p1514-hi">0.5</span><div className="p1514-cell">mid</div><span className="p1514-cell p1514-hi">0.8</span><div className="p1514-cell">end</div></div>
  <div className="p1514-cap">Multiply the edge chances along a route; keep the route with the largest product</div>
</div>
    </>
  )
}
