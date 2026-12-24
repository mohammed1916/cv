// Overview visual: k-th missing positive. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1539-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1539-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1539-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1539-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1539-pulse 2.4s ease-in-out infinite}
.p1539-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1539-arrow{font-size:14px;color:var(--primary)}
@keyframes p1539-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1539-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1539-wrap">
  <div className="p1539-row">{[2,3,4,7].map(v=><div key={v} className="p1539-cell">{v}</div>)}</div>
  <div className="p1539-row">{[1,5,6].map(v=><div key={v} className="p1539-cell p1539-hi">{v}</div>)}</div>
  <div className="p1539-cap">Count the gaps in order; the k-th gap value is the answer</div>
</div>
    </>
  )
}
