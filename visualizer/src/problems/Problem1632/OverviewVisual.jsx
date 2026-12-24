// Overview visual: Rank a matrix. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1632-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1632-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1632-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1632-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1632-pulse 2.4s ease-in-out infinite}
.p1632-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1632-arrow{font-size:14px;color:var(--primary)}
@keyframes p1632-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1632-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1632-wrap">
  <div className="p1632-row"><div className="p1632-cell">5 3</div><div className="p1632-cell">5 9</div></div>
  <div className="p1632-row"><div className="p1632-cell p1632-hi">1 1 2</div></div>
  <div className="p1632-cap">Equal values share a rank; ranks respect the row and column order</div>
</div>
    </>
  )
}
