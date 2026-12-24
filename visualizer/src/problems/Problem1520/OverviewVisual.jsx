// Overview visual: Non-overlapping letter spans. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1520-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1520-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1520-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1520-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1520-pulse 2.4s ease-in-out infinite}
.p1520-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1520-arrow{font-size:14px;color:var(--primary)}
@keyframes p1520-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1520-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1520-wrap">
  <div className="p1520-row">{'abacbc'.split('').map((c,i)=><div key={i} className="p1520-cell">{c}</div>)}</div>
  <div className="p1520-row"><span className="p1520-cell p1520-hi" style={{minWidth:90}}>a: 0 to 2 (all a)</span></div>
  <div className="p1520-cap">Each chosen piece must hold every copy of its letters; pick the most pieces with no overlap</div>
</div>
    </>
  )
}
