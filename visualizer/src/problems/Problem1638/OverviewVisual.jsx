// Overview visual: One-letter difference pairs. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1638-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1638-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1638-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1638-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1638-pulse 2.4s ease-in-out infinite}
.p1638-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1638-arrow{font-size:14px;color:var(--primary)}
@keyframes p1638-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1638-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1638-wrap">
  <div className="p1638-row"><div className="p1638-cell">ab</div><span className="p1638-arrow">vs</span><div className="p1638-cell">ac</div><span className="p1638-cell p1638-hi">1 diff</span></div>
  <div className="p1638-cap">Count pairs of equal-length substrings, one from each string, that differ in one place</div>
</div>
    </>
  )
}
