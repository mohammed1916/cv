// Overview visual: Missing customer IDs. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1613-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1613-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1613-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1613-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1613-pulse 2.4s ease-in-out infinite}
.p1613-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1613-arrow{font-size:14px;color:var(--primary)}
@keyframes p1613-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1613-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1613-wrap">
  <div className="p1613-row">{[1,2,4,5,8].map(v=><div key={v} className="p1613-cell">{v}</div>)}</div>
  <div className="p1613-row"><div className="p1613-cell p1613-hi">3</div><div className="p1613-cell p1613-hi">6</div><div className="p1613-cell p1613-hi">7</div></div>
  <div className="p1613-cap">List the gaps in the sorted ID list</div>
</div>
    </>
  )
}
