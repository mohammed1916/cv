export default function OverviewVisual() {
  return (
    <div className="Problem191-wrap" role="img" aria-label="Count the set bits of a number">
      <style>{`
.Problem191-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem191-goal{font-weight:600;text-align:center;max-width:520px}
.Problem191-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem191-cell,.Problem191-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem191-box{min-width:90px}
.Problem191-arrow{color:var(--text-dim)}
.Problem191-grid{display:flex;flex-direction:column;gap:4px}
.Problem191-gr{display:flex;gap:4px;justify-content:center}
.Problem191-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem191-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem191-th{color:var(--text-dim);font-weight:600}
.Problem191-td{min-width:70px;text-align:center;font-family:monospace}
.Problem191-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem191-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem191-cap 9s infinite}
@keyframes Problem191-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem191-wrap *{animation:none !important}.Problem191-cap span:first-child{opacity:1}}
@keyframes Problem191-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem191-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem191-go{display:inline-block;animation:Problem191-slide 3s ease-in-out infinite}.Problem191-out{animation:Problem191-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem191-goal">Count the set bits of a number</div>
      <div className="Problem191-row"><span className="Problem191-box">1011</span><span className="Problem191-arrow Problem191-go">→</span><span className="Problem191-box Problem191-out">3</span></div>
      <div className="Problem191-cap"><span style={{ animationDelay: '0s' }}>Clear the lowest set bit</span><span style={{ animationDelay: '3s' }}>Count each clear</span><span style={{ animationDelay: '6s' }}>Stop at zero</span></div>
    </div>
  );
}
