// Overview visual: Split into three equal ones. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1573-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1573-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1573-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1573-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1573-pulse 2.4s ease-in-out infinite}
.p1573-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1573-arrow{font-size:14px;color:var(--primary)}
@keyframes p1573-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1573-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1573-wrap">
  <div className="p1573-row">{[1,0,1,0,1,0].map((v,i)=><div key={i} className="p1573-cell" style={{animation:(i===1||i===3)?'p1573-pulse 2s infinite':'none'}}>{v}</div>)}</div>
  <div className="p1573-cap">Cut in two places so each of the three parts holds the same count of ones</div>
</div>
    </>
  )
}
