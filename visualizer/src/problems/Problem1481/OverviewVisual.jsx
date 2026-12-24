// Overview visual: Remove k items, keep few kinds. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1481-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1481-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1481-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1481-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1481-pulse 2.4s ease-in-out infinite}
.p1481-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1481-arrow{font-size:14px;color:var(--primary)}
@keyframes p1481-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1481-wrap *{animation:none!important}}
@keyframes p1481-drop{0%,40%{opacity:1}60%,100%{opacity:.15;transform:translateY(8px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1481-wrap">
  <div className="p1481-row">{[5,5,3,3,3,9].map((v,i)=><div key={i} className="p1481-cell" style={{animation:'p1481-drop 3s '+(i*0.3)+'s infinite'}}>{v}</div>)}</div>
  <div className="p1481-cap">Remove whole groups of the same value first, to lose as few kinds as possible</div>
  <div className="p1481-row"><span className="p1481-cell p1481-hi">distinct left: fewest</span></div>
</div>
    </>
  )
}
