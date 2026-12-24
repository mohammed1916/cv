// Overview visual: Longest repeated word run. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1668-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1668-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1668-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1668-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1668-pulse 2.4s ease-in-out infinite}
.p1668-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1668-arrow{font-size:14px;color:var(--primary)}
@keyframes p1668-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1668-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1668-wrap">
  <div className="p1668-row">{['ab','ab','ab','c'].map((c,i)=><div key={i} className={'p1668-cell'+(i<3?' p1668-hi':'')}>{c}</div>)}</div>
  <div className="p1668-cap">Find the most times a word repeats back to back inside the sequence</div>
</div>
    </>
  )
}
