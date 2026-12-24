// Overview visual: Digits that can form a palindrome. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1542-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1542-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1542-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1542-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1542-pulse 2.4s ease-in-out infinite}
.p1542-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1542-arrow{font-size:14px;color:var(--primary)}
@keyframes p1542-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1542-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1542-wrap">
  <div className="p1542-row">{[3,1,3,1,2].map((v,i)=><div key={i} className="p1542-cell">{v}</div>)}</div>
  <div className="p1542-cap">A substring works when at most one digit appears an odd number of times</div>
</div>
    </>
  )
}
