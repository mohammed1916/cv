// Overview visual: Sell balls at fading prices. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1648-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1648-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1648-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1648-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1648-pulse 2.4s ease-in-out infinite}
.p1648-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1648-arrow{font-size:14px;color:var(--primary)}
@keyframes p1648-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1648-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1648-wrap">
  <div className="p1648-row"><div className="p1648-cell">red 10</div><div className="p1648-cell">red 9</div><div className="p1648-cell">red 8</div><span className="p1648-arrow">sell top</span></div>
  <div className="p1648-cap">Each sale takes the current price; each sale lowers that colour's price by one</div>
</div>
    </>
  )
}
