// Overview visual: Climb with bricks and ladders. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1642-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1642-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1642-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1642-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1642-pulse 2.4s ease-in-out infinite}
.p1642-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1642-arrow{font-size:14px;color:var(--primary)}
@keyframes p1642-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1642-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1642-wrap">
  <div className="p1642-row"><div className="p1642-cell">4 &rarr; 9</div><span className="p1642-arrow">bricks</span><div className="p1642-cell p1642-hi">ladder</div></div>
  <div className="p1642-cap">Spend ladders on the biggest climbs and bricks on the rest</div>
</div>
    </>
  )
}
