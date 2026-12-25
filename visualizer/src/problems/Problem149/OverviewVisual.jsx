export default function OverviewVisual() {
  return (
    <div className="Problem149-wrap" role="img" aria-label="Most points on one straight line">
      <style>{`
.Problem149-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem149-goal{font-weight:600;text-align:center;max-width:520px}
.Problem149-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem149-cell,.Problem149-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem149-box{min-width:90px}
.Problem149-arrow{color:var(--text-dim)}
.Problem149-grid{display:flex;flex-direction:column;gap:4px}
.Problem149-gr{display:flex;gap:4px;justify-content:center}
.Problem149-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem149-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem149-th{color:var(--text-dim);font-weight:600}
.Problem149-td{min-width:70px;text-align:center;font-family:monospace}
.Problem149-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem149-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem149-cap 9s infinite}
@keyframes Problem149-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem149-wrap *{animation:none !important}.Problem149-cap span:first-child{opacity:1}}
@keyframes Problem149-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem149-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem149-go{display:inline-block;animation:Problem149-slide 3s ease-in-out infinite}.Problem149-out{animation:Problem149-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem149-goal">Most points on one straight line</div>
      <div className="Problem149-row"><span className="Problem149-box">points on a plane</span><span className="Problem149-arrow Problem149-go">→</span><span className="Problem149-box Problem149-out">largest count</span></div>
      <div className="Problem149-cap"><span style={{ animationDelay: '0s' }}>Fix a base point</span><span style={{ animationDelay: '3s' }}>Count equal slopes from it</span><span style={{ animationDelay: '6s' }}>Keep the largest count</span></div>
    </div>
  );
}
