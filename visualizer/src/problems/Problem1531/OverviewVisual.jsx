// Overview visual: Shortest string after k deletions. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1531-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1531-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1531-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1531-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1531-pulse 2.4s ease-in-out infinite}
.p1531-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1531-arrow{font-size:14px;color:var(--primary)}
@keyframes p1531-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1531-wrap *{animation:none!important}}
@keyframes p1531-fade{0%,100%{opacity:1}50%{opacity:.1}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1531-wrap">
  <div className="p1531-row">{'aaabbc'.split('').map((c,i)=><div key={i} className="p1531-cell" style={{animation:i===2?'p1531-fade 2s infinite':'none'}}>{c}</div>)}</div>
  <div className="p1531-cap">Delete up to k letters, then count the runs that remain after compression</div>
</div>
    </>
  )
}
