export default function OverviewVisual() {
  return (
    <div className="Problem126-wrap" role="img" aria-label="All shortest word ladders between two words">
      <style>{`
.Problem126-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem126-goal{font-weight:600;text-align:center;max-width:520px}
.Problem126-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem126-cell,.Problem126-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem126-box{min-width:90px}
.Problem126-arrow{color:var(--text-dim)}
.Problem126-grid{display:flex;flex-direction:column;gap:4px}
.Problem126-gr{display:flex;gap:4px;justify-content:center}
.Problem126-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem126-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem126-th{color:var(--text-dim);font-weight:600}
.Problem126-td{min-width:70px;text-align:center;font-family:monospace}
.Problem126-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem126-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem126-cap 9s infinite}
@keyframes Problem126-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem126-wrap *{animation:none !important}.Problem126-cap span:first-child{opacity:1}}
@keyframes Problem126-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem126-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem126-go{display:inline-block;animation:Problem126-slide 3s ease-in-out infinite}.Problem126-out{animation:Problem126-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem126-goal">All shortest word ladders between two words</div>
      <div className="Problem126-row"><span className="Problem126-box">begin, end, word list</span><span className="Problem126-arrow Problem126-go">→</span><span className="Problem126-box Problem126-out">every shortest path</span></div>
      <div className="Problem126-cap"><span style={{ animationDelay: '0s' }}>Change one letter per step</span><span style={{ animationDelay: '3s' }}>BFS finds the shortest length</span><span style={{ animationDelay: '6s' }}>Rebuild every path of that length</span></div>
    </div>
  );
}
