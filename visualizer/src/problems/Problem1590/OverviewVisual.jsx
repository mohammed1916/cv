// Overview visual: Remove shortest block for divisible sum. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1590-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1590-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1590-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1590-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1590-pulse 2.4s ease-in-out infinite}
.p1590-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1590-arrow{font-size:14px;color:var(--primary)}
@keyframes p1590-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1590-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1590-wrap">
  <div className="p1590-row">{[3,1,4,2].map((v,i)=><div key={i} className={'p1590-cell'+(i===1||i===2?' p1590-hi':'')}>{v}</div>)}</div>
  <div className="p1590-cap">Remove the shortest run whose sum fixes the remainder mod p</div>
</div>
    </>
  )
}
