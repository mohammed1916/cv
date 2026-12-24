// Overview visual: Lowest common ancestor via parents. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1650-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1650-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1650-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1650-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1650-pulse 2.4s ease-in-out infinite}
.p1650-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1650-arrow{font-size:14px;color:var(--primary)}
@keyframes p1650-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1650-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1650-wrap">
  <div className="p1650-row"><div className="p1650-cell">p</div><span className="p1650-arrow">up</span><div className="p1650-cell p1650-hi">shared</div><span className="p1650-arrow">down</span><div className="p1650-cell">q</div></div>
  <div className="p1650-cap">Walk parent links from both nodes until they meet</div>
</div>
    </>
  )
}
