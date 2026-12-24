// Overview visual: Segments on a line. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1621-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1621-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1621-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1621-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1621-pulse 2.4s ease-in-out infinite}
.p1621-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1621-arrow{font-size:14px;color:var(--primary)}
@keyframes p1621-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1621-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1621-wrap">
  <div className="p1621-row">{[1,2,3,4].map(i=><div key={i} className="p1621-cell">{i}</div>)}</div>
  <div className="p1621-cap">Count ways to place k segments that do not overlap on the points</div>
</div>
    </>
  )
}
