// Overview visual: Reorder that keeps the same tree. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1569-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1569-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1569-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1569-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1569-pulse 2.4s ease-in-out infinite}
.p1569-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1569-arrow{font-size:14px;color:var(--primary)}
@keyframes p1569-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1569-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1569-wrap">
  <div className="p1569-row"><div className="p1569-cell">2</div><div className="p1569-cell">1</div><div className="p1569-cell">3</div></div>
  <div className="p1569-cap">Count orders that insert values into the same tree, the root staying first</div>
</div>
    </>
  )
}
