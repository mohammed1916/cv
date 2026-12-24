// Overview visual: Folder depth after logs. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1598-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1598-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1598-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1598-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1598-pulse 2.4s ease-in-out infinite}
.p1598-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1598-arrow{font-size:14px;color:var(--primary)}
@keyframes p1598-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1598-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1598-wrap">
  <div className="p1598-row"><span className="p1598-cell">/a</span><span className="p1598-arrow">&rarr;</span><span className="p1598-cell">/a/b</span><span className="p1598-arrow">&larr; ../</span><span className="p1598-cell p1598-hi">/a</span></div>
  <div className="p1598-cap">Each log line moves into a folder, out a level, or stays put</div>
</div>
    </>
  )
}
