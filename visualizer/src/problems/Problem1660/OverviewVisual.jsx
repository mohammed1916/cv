// Overview visual: Repair a wrong right-link. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1660-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1660-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1660-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1660-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1660-pulse 2.4s ease-in-out infinite}
.p1660-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1660-arrow{font-size:14px;color:var(--primary)}
@keyframes p1660-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1660-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1660-wrap">
  <div className="p1660-row"><div className="p1660-cell">a</div><span className="p1660-arrow">&rarr; b</span><div className="p1660-cell p1660-hi">wrong link</div></div>
  <div className="p1660-cap">Point each node's right link at the next node on its level</div>
</div>
    </>
  )
}
