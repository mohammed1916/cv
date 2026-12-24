// Overview visual: Dry lakes before they flood. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1488-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1488-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1488-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1488-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1488-pulse 2.4s ease-in-out infinite}
.p1488-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1488-arrow{font-size:14px;color:var(--primary)}
@keyframes p1488-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1488-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1488-wrap">
  <div className="p1488-row">{[1,0,2,0,1].map((d,i)=><div key={i} className="p1488-cell" style={{background:d?'#bfdbfe':'#fef3c7'}}>{d?'rain '+d:'dry'}</div>)}</div>
  <div className="p1488-cap">A dry day (blue to yellow) can dry a lake before the next rain on it</div>
  <div className="p1488-row"><span className="p1488-cell p1488-hi">save each dry day for the right lake</span></div>
</div>
    </>
  )
}
