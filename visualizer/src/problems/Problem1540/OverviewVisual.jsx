// Overview visual: Shift letters with move budget. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1540-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1540-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1540-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1540-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1540-pulse 2.4s ease-in-out infinite}
.p1540-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1540-arrow{font-size:14px;color:var(--primary)}
@keyframes p1540-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1540-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1540-wrap">
  <div className="p1540-row"><div className="p1540-cell">a</div><span className="p1540-arrow">&rarr; +1</span><div className="p1540-cell p1540-hi">b</div></div>
  <div className="p1540-cap">Each shift amount may be used only once; test that every letter fits in its own shift</div>
</div>
    </>
  )
}
