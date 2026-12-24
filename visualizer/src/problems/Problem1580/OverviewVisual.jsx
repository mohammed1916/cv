// Overview visual: Boxes from either end. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1580-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1580-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1580-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1580-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1580-pulse 2.4s ease-in-out infinite}
.p1580-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1580-arrow{font-size:14px;color:var(--primary)}
@keyframes p1580-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1580-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1580-wrap">
  <div className="p1580-row"><span className="p1580-arrow">&rarr;</span><div className="p1580-cell">room</div><span className="p1580-arrow">&larr;</span></div>
  <div className="p1580-cap">A box can enter from either end; place as many as the room heights allow</div>
</div>
    </>
  )
}
