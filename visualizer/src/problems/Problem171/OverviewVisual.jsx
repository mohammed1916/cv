export default function OverviewVisual() {
  return (
    <div className="Problem171-wrap" role="img" aria-label="Spreadsheet title to column number">
      <style>{`
.Problem171-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem171-goal{font-weight:600;text-align:center;max-width:520px}
.Problem171-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem171-cell,.Problem171-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem171-box{min-width:90px}
.Problem171-arrow{color:var(--text-dim)}
.Problem171-grid{display:flex;flex-direction:column;gap:4px}
.Problem171-gr{display:flex;gap:4px;justify-content:center}
.Problem171-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem171-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem171-th{color:var(--text-dim);font-weight:600}
.Problem171-td{min-width:70px;text-align:center;font-family:monospace}
.Problem171-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem171-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem171-cap 9s infinite}
@keyframes Problem171-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem171-wrap *{animation:none !important}.Problem171-cap span:first-child{opacity:1}}
@keyframes Problem171-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem171-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem171-go{display:inline-block;animation:Problem171-slide 3s ease-in-out infinite}.Problem171-out{animation:Problem171-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem171-goal">Spreadsheet title to column number</div>
      <div className="Problem171-row"><span className="Problem171-box">AB</span><span className="Problem171-arrow Problem171-go">→</span><span className="Problem171-box Problem171-out">28</span></div>
      <div className="Problem171-cap"><span style={{ animationDelay: '0s' }}>Read letters left to right</span><span style={{ animationDelay: '3s' }}>Value is previous times 26 plus letter</span><span style={{ animationDelay: '6s' }}>Stop at the end</span></div>
    </div>
  );
}
