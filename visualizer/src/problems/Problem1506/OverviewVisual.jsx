// Overview visual: Find the root of a tree. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1506-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1506-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1506-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1506-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1506-pulse 2.4s ease-in-out infinite}
.p1506-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1506-arrow{font-size:14px;color:var(--primary)}
@keyframes p1506-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1506-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1506-wrap">
  <div className="p1506-row"><div className="p1506-cell p1506-hi">root</div></div>
  <div className="p1506-row"><div className="p1506-cell">a</div><div className="p1506-cell">b</div></div>
  <div className="p1506-cap">The root is the only value that never appears as a child</div>
</div>
    </>
  )
}
