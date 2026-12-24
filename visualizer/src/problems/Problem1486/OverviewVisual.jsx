// Overview visual: XOR of a sequence. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1486-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1486-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1486-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1486-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1486-pulse 2.4s ease-in-out infinite}
.p1486-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1486-arrow{font-size:14px;color:var(--primary)}
@keyframes p1486-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1486-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1486-wrap">
  <div className="p1486-row">{[2,4,6,8].map((v,i)=><div key={i} className="p1486-cell" style={{animation:'p1486-pulse 2s '+(i*0.4)+'s infinite'}}>{v}</div>)}</div>
  <div className="p1486-cap">values start, start+2, start+4 ... combined with XOR one at a time</div>
  <div className="p1486-row"><span className="p1486-cell p1486-hi">running XOR</span></div>
</div>
    </>
  )
}
