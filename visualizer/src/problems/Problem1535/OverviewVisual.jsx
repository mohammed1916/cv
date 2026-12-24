// Overview visual: Winning streak in a line game. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1535-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1535-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1535-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1535-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1535-pulse 2.4s ease-in-out infinite}
.p1535-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1535-arrow{font-size:14px;color:var(--primary)}
@keyframes p1535-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1535-wrap *{animation:none!important}}
@keyframes p1535-slide{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1535-wrap">
  <div className="p1535-row"><div className="p1535-cell p1535-hi" style={{animation:'p1535-slide 2s infinite'}}>2 wins</div><span className="p1535-arrow">vs</span><div className="p1535-cell">5</div></div>
  <div className="p1535-cap">The champion stays and the loser goes to the back; the first to win k in a row takes the game</div>
</div>
    </>
  )
}
