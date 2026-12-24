// Overview visual: Delete to make counts unique. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1647-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1647-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1647-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1647-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1647-pulse 2.4s ease-in-out infinite}
.p1647-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1647-arrow{font-size:14px;color:var(--primary)}
@keyframes p1647-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1647-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1647-wrap">
  <div className="p1647-row"><div className="p1647-cell">a x3</div><div className="p1647-cell">b x3</div><div className="p1647-cell p1647-hi">c x2</div></div>
  <div className="p1647-cap">Remove letters until no two letters keep the same nonzero count</div>
</div>
    </>
  )
}
