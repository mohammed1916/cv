// Overview visual: Do two word lists spell the same?. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1662-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1662-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1662-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1662-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1662-pulse 2.4s ease-in-out infinite}
.p1662-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1662-arrow{font-size:14px;color:var(--primary)}
@keyframes p1662-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1662-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1662-wrap">
  <div className="p1662-row"><div className="p1662-cell">ab + c</div><span className="p1662-arrow">=</span><div className="p1662-cell">a + bc</div></div>
  <div className="p1662-cap">Join each list's pieces into one string and compare the two results</div>
</div>
    </>
  )
}
