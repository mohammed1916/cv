// Overview visual: Balances after transfers. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1555-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1555-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1555-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1555-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1555-pulse 2.4s ease-in-out infinite}
.p1555-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1555-arrow{font-size:14px;color:var(--primary)}
@keyframes p1555-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1555-wrap *{animation:none!important}}
@keyframes p1555-nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1555-wrap">
  <div className="p1555-row"><div className="p1555-cell">Ann 10</div><span className="p1555-arrow" style={{animation:'p1555-nudge 2s infinite'}}>&rarr; 4</span><div className="p1555-cell p1555-hi">Bo 14</div></div>
  <div className="p1555-cap">Apply each transfer to the account balances</div>
</div>
    </>
  )
}
