// Overview visual: Critical edges in a graph. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1489-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1489-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1489-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1489-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1489-pulse 2.4s ease-in-out infinite}
.p1489-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1489-arrow{font-size:14px;color:var(--primary)}
@keyframes p1489-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1489-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1489-wrap">
  <div className="p1489-row"><div className="p1489-cell">1</div><span className="p1489-cell p1489-hi" style={{animation:'p1489-pulse 2s infinite'}}>w3</span><div className="p1489-cell">2</div></div>
  <div className="p1489-row"><div className="p1489-cell">3</div><span className="p1489-cell">w1</span><div className="p1489-cell">4</div></div>
  <div className="p1489-cap">Remove each edge and check if the minimum spanning tree weight rises</div>
</div>
    </>
  )
}
