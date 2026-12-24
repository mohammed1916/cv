// Overview visual: Products per date. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1484-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1484-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1484-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1484-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1484-pulse 2.4s ease-in-out infinite}
.p1484-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1484-arrow{font-size:14px;color:var(--primary)}
@keyframes p1484-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1484-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1484-wrap">
  <div className="p1484-row"><div className="p1484-cell">2020-06-01</div><span className="p1484-arrow">&rarr;</span><div className="p1484-cell p1484-hi">tea, milk</div></div>
  <div className="p1484-row"><div className="p1484-cell">2020-06-02</div><span className="p1484-arrow">&rarr;</span><div className="p1484-cell p1484-hi">tea</div></div>
  <div className="p1484-cap">Group rows by date, keep each product once, and count the distinct products</div>
</div>
    </>
  )
}
