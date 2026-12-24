// Overview visual: Smallest string by moves. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1625-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1625-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1625-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1625-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1625-pulse 2.4s ease-in-out infinite}
.p1625-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1625-arrow{font-size:14px;color:var(--primary)}
@keyframes p1625-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1625-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1625-wrap">
  <div className="p1625-row"><span className="p1625-cell">5</span><span className="p1625-arrow">+3 on odd</span><span className="p1625-cell">8</span><span className="p1625-arrow">rotate</span><span className="p1625-cell p1625-hi">0</span></div>
  <div className="p1625-cap">Repeat the two moves in any order and keep the smallest string reached</div>
</div>
    </>
  )
}
