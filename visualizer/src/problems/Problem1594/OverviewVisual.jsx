// Overview visual: Best product path in a grid. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1594-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1594-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1594-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1594-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1594-pulse 2.4s ease-in-out infinite}
.p1594-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1594-arrow{font-size:14px;color:var(--primary)}
@keyframes p1594-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1594-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1594-wrap">
  <div className="p1594-row"><div className="p1594-cell">1</div><span className="p1594-arrow">&rarr;</span><div className="p1594-cell">-2</div><span className="p1594-arrow">&rarr;</span><div className="p1594-cell p1594-hi">3</div></div>
  <div className="p1594-cap">Walk right and down only; keep a product that stays non-negative</div>
</div>
    </>
  )
}
