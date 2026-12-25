export default function OverviewVisual() {
  return (
    <div className="Problem52-wrap" role="img" aria-label="Count the queen placements that never attack">
      <style>{`
.Problem52-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem52-goal{font-weight:600;text-align:center;max-width:520px}
.Problem52-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem52-cell,.Problem52-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem52-box{min-width:90px}
.Problem52-arrow{color:var(--text-dim)}
.Problem52-grid{display:flex;flex-direction:column;gap:4px}
.Problem52-gr{display:flex;gap:4px;justify-content:center}
.Problem52-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem52-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem52-th{color:var(--text-dim);font-weight:600}
.Problem52-td{min-width:70px;text-align:center;font-family:monospace}
.Problem52-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem52-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem52-cap 9s infinite}
@keyframes Problem52-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem52-wrap *{animation:none !important}.Problem52-cap span:first-child{opacity:1}}
@keyframes Problem52-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem52-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem52-go{display:inline-block;animation:Problem52-slide 3s ease-in-out infinite}.Problem52-out{animation:Problem52-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem52-goal">Count the queen placements that never attack</div>
      <div className="Problem52-row"><span className="Problem52-box">n = 4</span><span className="Problem52-arrow Problem52-go">→</span><span className="Problem52-box Problem52-out">2</span></div>
      <div className="Problem52-cap"><span style={{ animationDelay: '0s' }}>Place one queen per row</span><span style={{ animationDelay: '3s' }}>Track used columns and diagonals</span><span style={{ animationDelay: '6s' }}>Count the complete boards</span></div>
    </div>
  );
}
