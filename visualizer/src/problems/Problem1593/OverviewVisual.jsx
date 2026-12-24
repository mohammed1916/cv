// Overview visual: Split into unique pieces. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1593-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1593-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1593-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1593-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1593-pulse 2.4s ease-in-out infinite}
.p1593-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1593-arrow{font-size:14px;color:var(--primary)}
@keyframes p1593-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1593-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1593-wrap">
  <div className="p1593-row">{['ab','c','ab'].map((v,i)=><div key={i} className={'p1593-cell'+(v==='ab'&&i===2?' p1593-hi':'')}>{v}</div>)}</div>
  <div className="p1593-cap">Cut the string into the most pieces with no repeated piece</div>
</div>
    </>
  )
}
