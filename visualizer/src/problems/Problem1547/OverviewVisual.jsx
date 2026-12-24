// Overview visual: Cut a stick, pay the length. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1547-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1547-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1547-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1547-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1547-pulse 2.4s ease-in-out infinite}
.p1547-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1547-arrow{font-size:14px;color:var(--primary)}
@keyframes p1547-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1547-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1547-wrap">
  <div className="p1547-row"><div className="p1547-cell">0</div><div className="p1547-cell p1547-hi">2</div><div className="p1547-cell">5</div><div className="p1547-cell">7</div></div>
  <div className="p1547-cap">Each cut costs the length of the piece being cut; choose the cut order that is cheapest</div>
</div>
    </>
  )
}
