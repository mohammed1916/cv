export default function OverviewVisual() {
  return (
    <div className="Problem115-wrap" role="img" aria-label="Count subsequences of s that spell t">
      <style>{`
.Problem115-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem115-goal{font-weight:600;text-align:center;max-width:520px}
.Problem115-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem115-cell,.Problem115-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem115-box{min-width:90px}
.Problem115-arrow{color:var(--text-dim)}
.Problem115-grid{display:flex;flex-direction:column;gap:4px}
.Problem115-gr{display:flex;gap:4px;justify-content:center}
.Problem115-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem115-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem115-th{color:var(--text-dim);font-weight:600}
.Problem115-td{min-width:70px;text-align:center;font-family:monospace}
.Problem115-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem115-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem115-cap 9s infinite}
@keyframes Problem115-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem115-wrap *{animation:none !important}.Problem115-cap span:first-child{opacity:1}}
@keyframes Problem115-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem115-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem115-go{display:inline-block;animation:Problem115-slide 3s ease-in-out infinite}.Problem115-out{animation:Problem115-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem115-goal">Count subsequences of s that spell t</div>
      <div className="Problem115-row"><span className="Problem115-box">rabbbit / rabbit</span><span className="Problem115-arrow Problem115-go">→</span><span className="Problem115-box Problem115-out">3</span></div>
      <div className="Problem115-cap"><span style={{ animationDelay: '0s' }}>Match each letter of t in s</span><span style={{ animationDelay: '3s' }}>Each match can be taken or skipped</span><span style={{ animationDelay: '6s' }}>Sum the ways in a table</span></div>
    </div>
  );
}
