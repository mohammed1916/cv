// Overview visual: Insert with minimal cost. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1649-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1649-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1649-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1649-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1649-pulse 2.4s ease-in-out infinite}
.p1649-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1649-arrow{font-size:14px;color:var(--primary)}
@keyframes p1649-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1649-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1649-wrap">
  <div className="p1649-row"><div className="p1649-cell">1 3 5</div><span className="p1649-arrow">insert 4</span><div className="p1649-cell p1649-hi">cost 1</div></div>
  <div className="p1649-cap">Insertion cost is the smaller count of values on either side</div>
</div>
    </>
  )
}
