// Overview visual: Balance after transactions. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1587-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1587-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1587-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1587-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1587-pulse 2.4s ease-in-out infinite}
.p1587-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1587-arrow{font-size:14px;color:var(--primary)}
@keyframes p1587-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1587-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1587-wrap">
  <div className="p1587-row"><div className="p1587-cell">acct 1: 100</div><span className="p1587-arrow">&minus; 20</span><div className="p1587-cell p1587-hi">80</div></div>
  <div className="p1587-cap">Apply each deposit and withdrawal to the running balance</div>
</div>
    </>
  )
}
