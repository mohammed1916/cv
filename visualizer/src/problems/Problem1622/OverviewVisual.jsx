// Overview visual: Sequence with range updates. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1622-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1622-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1622-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1622-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1622-pulse 2.4s ease-in-out infinite}
.p1622-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1622-arrow{font-size:14px;color:var(--primary)}
@keyframes p1622-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1622-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1622-wrap">
  <div className="p1622-row"><span className="p1622-cell">append</span><span className="p1622-cell">add all</span><span className="p1622-cell">multiply all</span><span className="p1622-cell p1622-hi">read i</span></div>
  <div className="p1622-cap">Keep a lazy transform so each whole-list change stays cheap</div>
</div>
    </>
  )
}
