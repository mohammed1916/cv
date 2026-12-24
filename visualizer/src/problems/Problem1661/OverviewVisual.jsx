// Overview visual: Average time per machine. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1661-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1661-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1661-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1661-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1661-pulse 2.4s ease-in-out infinite}
.p1661-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1661-arrow{font-size:14px;color:var(--primary)}
@keyframes p1661-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1661-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1661-wrap">
  <div className="p1661-row"><div className="p1661-cell">start 0.1</div><span className="p1661-arrow">&rarr;</span><div className="p1661-cell">end 1.2</div><span className="p1661-cell p1661-hi">1.1 s</span></div>
  <div className="p1661-cap">Pair each start with its end for a machine, then average the durations</div>
</div>
    </>
  )
}
