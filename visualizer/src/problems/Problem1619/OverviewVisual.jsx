// Overview visual: Trimmed mean. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1619-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1619-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1619-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1619-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1619-pulse 2.4s ease-in-out infinite}
.p1619-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1619-arrow{font-size:14px;color:var(--primary)}
@keyframes p1619-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1619-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1619-wrap">
  <div className="p1619-row">{[1,2,5,6,40].map((v,i)=><div key={i} className={'p1619-cell'+(i===0||i===4?'':' p1619-hi')} style={{opacity:i===0||i===4?0.3:1}}>{v}</div>)}</div>
  <div className="p1619-cap">Drop the smallest and largest 5 percent, then average the rest</div>
</div>
    </>
  )
}
