// Overview visual: Best Ferris wheel rotation. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1599-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1599-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1599-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1599-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1599-pulse 2.4s ease-in-out infinite}
.p1599-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1599-arrow{font-size:14px;color:var(--primary)}
@keyframes p1599-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1599-wrap *{animation:none!important}}
@keyframes p1599-spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1599-wrap">
  <div className="p1599-row"><div className="p1599-cell" style={{animation:'p1599-spin 4s linear infinite'}}>&#127905;</div></div>
  <div className="p1599-cap">Count profit at each rotation; keep the rotation that gives the best total</div>
</div>
    </>
  )
}
