// Overview visual: Copy an N-ary tree. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1490-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1490-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1490-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1490-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1490-pulse 2.4s ease-in-out infinite}
.p1490-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1490-arrow{font-size:14px;color:var(--primary)}
@keyframes p1490-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1490-wrap *{animation:none!important}}
@keyframes p1490-nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1490-wrap">
  <div className="p1490-row"><div className="p1490-cell">1</div><span className="p1490-arrow" style={{animation:'p1490-nudge 2s infinite'}}>&rarr; copy &rarr;</span><div className="p1490-cell p1490-hi">1'</div></div>
  <div className="p1490-row"><div className="p1490-cell">2 3 4</div><span className="p1490-arrow">&rarr;</span><div className="p1490-cell">2' 3' 4'</div></div>
  <div className="p1490-cap">Each node is recreated with the same child order</div>
</div>
    </>
  )
}
