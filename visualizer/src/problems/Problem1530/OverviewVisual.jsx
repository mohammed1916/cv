// Overview visual: Leaf pairs within a distance. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1530-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1530-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1530-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1530-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1530-pulse 2.4s ease-in-out infinite}
.p1530-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1530-arrow{font-size:14px;color:var(--primary)}
@keyframes p1530-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1530-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1530-wrap">
  <div className="p1530-row"><div className="p1530-cell">leaf A</div><span className="p1530-arrow">distance 2</span><div className="p1530-cell">leaf B</div></div>
  <div className="p1530-row"><div className="p1530-cell">leaf C</div><span className="p1530-arrow">distance 4</span><div className="p1530-cell">leaf D</div></div>
  <div className="p1530-cap">Count leaf pairs whose tree distance is within the limit</div>
</div>
    </>
  )
}
