// Overview visual: Routes within a fuel budget. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1575-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1575-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1575-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1575-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1575-pulse 2.4s ease-in-out infinite}
.p1575-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1575-arrow{font-size:14px;color:var(--primary)}
@keyframes p1575-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1575-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1575-wrap">
  <div className="p1575-row"><div className="p1575-cell">start</div><span className="p1575-arrow">&rarr; road &rarr;</span><div className="p1575-cell">end</div></div>
  <div className="p1575-cap">Count routes from start to finish whose total road length stays within the fuel</div>
</div>
    </>
  )
}
