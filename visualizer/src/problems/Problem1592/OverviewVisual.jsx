// Overview visual: Even spacing between words. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1592-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1592-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1592-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1592-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1592-pulse 2.4s ease-in-out infinite}
.p1592-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1592-arrow{font-size:14px;color:var(--primary)}
@keyframes p1592-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1592-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1592-wrap">
  <div className="p1592-row"><div className="p1592-cell">hi</div><span className="p1592-cell" style={{minWidth:24}}>_</span><div className="p1592-cell">there</div><span className="p1592-cell" style={{minWidth:24}}>_</span><div className="p1592-cell">you</div></div>
  <div className="p1592-cap">Spread the spaces evenly; leftover spaces go at the end</div>
</div>
    </>
  )
}
