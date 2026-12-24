// Overview visual: Row swaps for trailing zeros. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1536-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1536-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1536-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1536-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1536-pulse 2.4s ease-in-out infinite}
.p1536-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1536-arrow{font-size:14px;color:var(--primary)}
@keyframes p1536-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1536-wrap *{animation:none!important}}
@keyframes p1536-nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1536-wrap">
  <div className="p1536-row"><span className="p1536-cell">row 1: 1 0 0</span></div>
  <div className="p1536-row"><span className="p1536-cell" style={{animation:'p1536-nudge 2.2s infinite'}}>row 2: 0 0 1</span></div>
  <div className="p1536-cap">Swap neighbouring rows until zeros pile up on the right; count the swaps</div>
</div>
    </>
  )
}
