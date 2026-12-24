// Overview visual: Largest font that fits. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1618-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1618-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1618-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1618-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1618-pulse 2.4s ease-in-out infinite}
.p1618-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1618-arrow{font-size:14px;color:var(--primary)}
@keyframes p1618-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1618-wrap *{animation:none!important}}
@keyframes p1618-grow{0%,100%{transform:scale(.8)}50%{transform:scale(1.25)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1618-wrap">
  <div className="p1618-row"><div className="p1618-cell" style={{fontSize:12,animation:'p1618-grow 2.6s infinite'}}>Aa</div></div>
  <div className="p1618-cap">Grow the font size until the text would overflow the box; keep the last size that fits</div>
</div>
    </>
  )
}
