// Overview visual: Pieces that form the array. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1640-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1640-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1640-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1640-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1640-pulse 2.4s ease-in-out infinite}
.p1640-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1640-arrow{font-size:14px;color:var(--primary)}
@keyframes p1640-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1640-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1640-wrap">
  <div className="p1640-row"><div className="p1640-cell">[91]</div><div className="p1640-cell">[4,64]</div></div>
  <div className="p1640-row"><div className="p1640-cell p1640-hi">join in some order</div></div>
  <div className="p1640-cap">Each piece must be used once, and together they must spell the array exactly</div>
</div>
    </>
  )
}
