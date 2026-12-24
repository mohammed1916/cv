// Overview visual: Maximal network rank. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1615-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1615-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1615-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1615-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1615-pulse 2.4s ease-in-out infinite}
.p1615-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1615-arrow{font-size:14px;color:var(--primary)}
@keyframes p1615-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1615-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1615-wrap">
  <div className="p1615-row"><div className="p1615-cell">city A (3 roads)</div><span className="p1615-arrow">+</span><div className="p1615-cell">city B (2 roads)</div></div>
  <div className="p1615-cap">Count roads touching either city; subtract one if they connect directly</div>
</div>
    </>
  )
}
