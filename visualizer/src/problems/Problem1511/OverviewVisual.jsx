// Overview visual: Spend in both months. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1511-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1511-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1511-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1511-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1511-pulse 2.4s ease-in-out infinite}
.p1511-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1511-arrow{font-size:14px;color:var(--primary)}
@keyframes p1511-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1511-wrap *{animation:none!important}}
@keyframes p1511-grow{0%,100%{transform:scale(.95)}50%{transform:scale(1.05)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1511-wrap">
  <div className="p1511-row"><div className="p1511-cell">June</div><div className="p1511-cell">July</div></div>
  <div className="p1511-row"><div className="p1511-cell p1511-hi" style={{animation:'p1511-grow 2.4s infinite'}}>&ge; 100</div><div className="p1511-cell p1511-hi">&ge; 100</div></div>
  <div className="p1511-cap">A customer qualifies only when both months reach the threshold</div>
</div>
    </>
  )
}
