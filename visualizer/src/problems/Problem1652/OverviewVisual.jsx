// Overview visual: Sum of next k values, circular. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1652-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1652-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1652-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1652-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1652-pulse 2.4s ease-in-out infinite}
.p1652-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1652-arrow{font-size:14px;color:var(--primary)}
@keyframes p1652-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1652-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1652-wrap">
  <div className="p1652-row">{[2,4,6,8].map((v,i)=><div key={i} className={'p1652-cell'+(i===0?' p1652-hi':'')}>{v}</div>)}</div>
  <div className="p1652-cap">Replace each value with the sum of the next k values, wrapping around the ends</div>
</div>
    </>
  )
}
