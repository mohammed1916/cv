// Overview visual: Match an e-mail pattern. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1517-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1517-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1517-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1517-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1517-pulse 2.4s ease-in-out infinite}
.p1517-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1517-arrow{font-size:14px;color:var(--primary)}
@keyframes p1517-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1517-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1517-wrap">
  <div className="p1517-row"><div className="p1517-cell p1517-hi">name@site.com</div><span className="p1517-cell">pass</span></div>
  <div className="p1517-row"><div className="p1517-cell">name@site</div><span className="p1517-cell">fail</span></div>
  <div className="p1517-cap">Keep rows whose address matches the rule for user name and domain</div>
</div>
    </>
  )
}
