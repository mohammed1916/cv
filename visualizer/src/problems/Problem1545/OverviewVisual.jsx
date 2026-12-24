// Overview visual: Bit in a growing string. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1545-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1545-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1545-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1545-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1545-pulse 2.4s ease-in-out infinite}
.p1545-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1545-arrow{font-size:14px;color:var(--primary)}
@keyframes p1545-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1545-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1545-wrap">
  <div className="p1545-row"><div className="p1545-cell">0</div><span className="p1545-arrow">&rarr;</span><div className="p1545-cell">0 1 1</div><span className="p1545-arrow">&rarr;</span><div className="p1545-cell p1545-hi">0 1 1 1 0 0 1</div></div>
  <div className="p1545-cap">Each step keeps the old string, adds a 1, then the inverted reversed copy</div>
</div>
    </>
  )
}
