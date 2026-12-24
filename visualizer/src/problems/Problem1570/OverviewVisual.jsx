// Overview visual: Sparse vector dot product. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1570-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1570-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1570-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1570-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1570-pulse 2.4s ease-in-out infinite}
.p1570-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1570-arrow{font-size:14px;color:var(--primary)}
@keyframes p1570-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1570-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1570-wrap">
  <div className="p1570-row"><div className="p1570-cell">0 2 0 3</div><span className="p1570-cell">.</span><div className="p1570-cell">1 0 4 0</div></div>
  <div className="p1570-row"><span className="p1570-cell p1570-hi">only positions where both are nonzero add</span></div>
</div>
    </>
  )
}
