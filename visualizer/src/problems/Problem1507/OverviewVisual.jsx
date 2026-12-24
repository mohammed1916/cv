// Overview visual: Date text to ISO. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1507-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1507-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1507-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1507-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1507-pulse 2.4s ease-in-out infinite}
.p1507-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1507-arrow{font-size:14px;color:var(--primary)}
@keyframes p1507-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1507-wrap *{animation:none!important}}
@keyframes p1507-nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1507-wrap">
  <div className="p1507-row"><div className="p1507-cell">11th Mar 1987</div><span className="p1507-arrow" style={{animation:'p1507-nudge 2s infinite'}}>&rarr;</span><div className="p1507-cell p1507-hi">1987-03-11</div></div>
  <div className="p1507-cap">Read day, month and year; write year, two-digit month, two-digit day</div>
</div>
    </>
  )
}
