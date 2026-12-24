// Overview visual: Thousand separator. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1556-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1556-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1556-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1556-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1556-pulse 2.4s ease-in-out infinite}
.p1556-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1556-arrow{font-size:14px;color:var(--primary)}
@keyframes p1556-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1556-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1556-wrap">
  <div className="p1556-row"><div className="p1556-cell">1234567</div><span className="p1556-arrow">&rarr;</span><div className="p1556-cell p1556-hi">1.234.567</div></div>
  <div className="p1556-cap">Group digits in threes from the right and insert dots between groups</div>
</div>
    </>
  )
}
