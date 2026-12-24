// Overview visual: Move a subtree. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1516-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1516-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1516-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1516-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1516-pulse 2.4s ease-in-out infinite}
.p1516-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1516-arrow{font-size:14px;color:var(--primary)}
@keyframes p1516-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1516-wrap *{animation:none!important}}
@keyframes p1516-nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(8px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1516-wrap">
  <div className="p1516-row"><div className="p1516-cell">p</div><div className="p1516-cell">q</div></div>
  <div className="p1516-row"><div className="p1516-cell p1516-hi" style={{animation:'p1516-nudge 2.2s infinite'}}>node p</div><span className="p1516-arrow">moves under q</span></div>
  <div className="p1516-cap">Cut p and its subtree away, then hang it under q</div>
</div>
    </>
  )
}
