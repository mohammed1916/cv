// Overview visual: Sorted vowel strings. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1641-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1641-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1641-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1641-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1641-pulse 2.4s ease-in-out infinite}
.p1641-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1641-arrow{font-size:14px;color:var(--primary)}
@keyframes p1641-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1641-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1641-wrap">
  <div className="p1641-row">{['a','e','i','o','u'].map(v=><div key={v} className="p1641-cell" style={{animation:'p1641-pulse 2.4s '+('aeiou'.indexOf(v)*0.2)+'s infinite'}}>{v}</div>)}</div>
  <div className="p1641-cap">Count non-decreasing strings of a set length built from these five vowels</div>
</div>
    </>
  )
}
