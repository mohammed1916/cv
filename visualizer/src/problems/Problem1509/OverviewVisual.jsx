// Overview visual: Three moves to narrow the range. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1509-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1509-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1509-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1509-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1509-pulse 2.4s ease-in-out infinite}
.p1509-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1509-arrow{font-size:14px;color:var(--primary)}
@keyframes p1509-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1509-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1509-wrap">
  <div className="p1509-row">{[1,5,6,14,15].map((v,i)=><div key={i} className={'p1509-cell'+(i>=2&&i<=3?'':' p1509-hi')}>{v}</div>)}</div>
  <div className="p1509-cap">Change up to three values; the best choice trims the ends of the sorted list</div>
</div>
    </>
  )
}
