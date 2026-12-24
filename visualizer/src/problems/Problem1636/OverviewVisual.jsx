// Overview visual: Sort by frequency. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1636-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1636-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1636-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1636-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1636-pulse 2.4s ease-in-out infinite}
.p1636-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1636-arrow{font-size:14px;color:var(--primary)}
@keyframes p1636-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1636-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1636-wrap">
  <div className="p1636-row">{[3,1,1,2,2,2].map((v,i)=><div key={i} className="p1636-cell">{v}</div>)}</div>
  <div className="p1636-arrow">rarer first, larger value first on ties</div>
  <div className="p1636-row">{[3,1,1,2,2,2].map((v,i)=><div key={i} className="p1636-cell p1636-hi">{[3,1,1,2,2,2][i]}</div>)}</div>
</div>
    </>
  )
}
