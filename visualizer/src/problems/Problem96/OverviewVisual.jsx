export default function OverviewVisual() {
  return (
    <div className="Problem96-wrap" role="img" aria-label="Count unique BST shapes">
      <style>{`
.Problem96-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem96-goal{font-weight:600;text-align:center;max-width:520px}
.Problem96-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem96-cell,.Problem96-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem96-box{min-width:90px}
.Problem96-arrow{color:var(--text-dim)}
.Problem96-grid{display:flex;flex-direction:column;gap:4px}
.Problem96-gr{display:flex;gap:4px;justify-content:center}
.Problem96-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem96-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem96-th{color:var(--text-dim);font-weight:600}
.Problem96-td{min-width:70px;text-align:center;font-family:monospace}
.Problem96-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem96-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem96-cap 9s infinite}
@keyframes Problem96-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem96-wrap *{animation:none !important}.Problem96-cap span:first-child{opacity:1}}
@keyframes Problem96-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem96-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem96-go{display:inline-block;animation:Problem96-slide 3s ease-in-out infinite}.Problem96-out{animation:Problem96-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem96-goal">Count unique BST shapes</div>
      <div className="Problem96-row"><span className="Problem96-box">n = 3</span><span className="Problem96-arrow Problem96-go">→</span><span className="Problem96-box Problem96-out">5</span></div>
      <div className="Problem96-cap"><span style={{ animationDelay: '0s' }}>Pick each root</span><span style={{ animationDelay: '3s' }}>Multiply the left and right counts</span><span style={{ animationDelay: '6s' }}>Add the totals over roots</span></div>
    </div>
  );
}
