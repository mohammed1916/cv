export default function OverviewVisual() {
  return (
    <div className="Problem12-wrap" role="img" aria-label="Integer to Roman numeral by largest symbol first">
      <style>{`
.Problem12-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem12-goal{font-weight:600;text-align:center;max-width:520px}
.Problem12-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem12-cell,.Problem12-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem12-box{min-width:90px}
.Problem12-arrow{color:var(--text-dim)}
.Problem12-grid{display:flex;flex-direction:column;gap:4px}
.Problem12-gr{display:flex;gap:4px;justify-content:center}
.Problem12-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem12-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem12-th{color:var(--text-dim);font-weight:600}
.Problem12-td{min-width:70px;text-align:center;font-family:monospace}
.Problem12-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem12-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem12-cap 9s infinite}
@keyframes Problem12-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem12-wrap *{animation:none !important}.Problem12-cap span:first-child{opacity:1}}
@keyframes Problem12-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem12-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem12-go{display:inline-block;animation:Problem12-slide 3s ease-in-out infinite}.Problem12-out{animation:Problem12-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem12-goal">Integer to Roman numeral by largest symbol first</div>
      <div className="Problem12-row"><span className="Problem12-box">1408</span><span className="Problem12-arrow Problem12-go">→</span><span className="Problem12-box Problem12-out">MCDVIII</span></div>
      <div className="Problem12-cap"><span style={{ animationDelay: '0s' }}>Take the largest symbol that fits</span><span style={{ animationDelay: '3s' }}>Subtract its value</span><span style={{ animationDelay: '6s' }}>Repeat until zero</span></div>
    </div>
  );
}
