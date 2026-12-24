// Overview visual: Does the walk cross itself?. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1496-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1496-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1496-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1496-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1496-pulse 2.4s ease-in-out infinite}
.p1496-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1496-arrow{font-size:14px;color:var(--primary)}
@keyframes p1496-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1496-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1496-wrap">
  <div className="p1496-row"><span className="p1496-cell">start</span><span className="p1496-arrow">&rarr; N &rarr; E &rarr; S &rarr; W</span></div>
  <div className="p1496-row"><span className="p1496-cell p1496-hi" style={{animation:'p1496-pulse 1.6s infinite'}}>revisit</span><span className="p1496-cap">a visited point means the path crosses</span></div>
</div>
    </>
  )
}
