// Overview visual: Same-letter nodes in a subtree. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1519-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1519-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1519-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1519-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1519-pulse 2.4s ease-in-out infinite}
.p1519-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1519-arrow{font-size:14px;color:var(--primary)}
@keyframes p1519-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1519-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1519-wrap">
  <div className="p1519-row"><div className="p1519-cell">a</div></div>
  <div className="p1519-row"><div className="p1519-cell p1519-hi">a</div><div className="p1519-cell">b</div><div className="p1519-cell p1519-hi">a</div></div>
  <div className="p1519-cap">For each node, count the nodes below it with the same letter (itself included)</div>
</div>
    </>
  )
}
