// Overview visual: Reroot a tree at a leaf. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1666-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1666-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1666-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1666-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1666-pulse 2.4s ease-in-out infinite}
.p1666-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1666-arrow{font-size:14px;color:var(--primary)}
@keyframes p1666-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1666-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1666-wrap">
  <div className="p1666-row"><div className="p1666-cell">root</div><span className="p1666-arrow">&rarr; move</span><div className="p1666-cell p1666-hi">leaf</div></div>
  <div className="p1666-cap">Make the chosen leaf the new root while the tree stays valid</div>
</div>
    </>
  )
}
