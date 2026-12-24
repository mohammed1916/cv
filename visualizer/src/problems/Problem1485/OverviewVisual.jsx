// Overview visual: Copy a tree with random links. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1485-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1485-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1485-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1485-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1485-pulse 2.4s ease-in-out infinite}
.p1485-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1485-arrow{font-size:14px;color:var(--primary)}
@keyframes p1485-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1485-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1485-wrap">
  <div className="p1485-row"><div className="p1485-cell" style={{animation:'p1485-pulse 2.5s infinite'}}>A</div><span className="p1485-arrow">&rarr;</span><div className="p1485-cell" style={{animation:'p1485-pulse 2.5s .5s infinite'}}>B</div></div>
  <div className="p1485-row"><span className="p1485-cap">copy each node first, then wire left, right and random links</span></div>
  <div className="p1485-row"><div className="p1485-cell p1485-hi">A'</div><span className="p1485-arrow" style={{color:'var(--text-dim)'}}>- - - random - - -</span><div className="p1485-cell p1485-hi">B'</div></div>
</div>
    </>
  )
}
