// Overview visual: Pick values far from the middle. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1471-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1471-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1471-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1471-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1471-pulse 2.4s ease-in-out infinite}
.p1471-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1471-arrow{font-size:14px;color:var(--primary)}
@keyframes p1471-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1471-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1471-wrap">
  <div className="p1471-cap">Middle value marks the reference</div>
  <div className="p1471-row">{[1,3,5,7,9].map((v,i)=><div key={i} className={'p1471-cell'+(i===0||i===4?' p1471-hi':'')}>{v}</div>)}</div>
  <div className="p1471-row"><span className="p1471-cap">|value - middle| is the distance; keep the k largest</span></div>
  <div className="p1471-row"><div className="p1471-cell" style={{background:'transparent'}}>median 5</div></div>
</div>
    </>
  )
}
