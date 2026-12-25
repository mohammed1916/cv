export default function OverviewVisual() {
  return (
    <div className="Problem93-wrap" role="img" aria-label="Insert dots to form four valid IPv4 parts">
      <style>{`
.Problem93-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem93-goal{font-weight:600;text-align:center;max-width:520px}
.Problem93-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem93-cell,.Problem93-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem93-box{min-width:90px}
.Problem93-arrow{color:var(--text-dim)}
.Problem93-grid{display:flex;flex-direction:column;gap:4px}
.Problem93-gr{display:flex;gap:4px;justify-content:center}
.Problem93-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem93-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem93-th{color:var(--text-dim);font-weight:600}
.Problem93-td{min-width:70px;text-align:center;font-family:monospace}
.Problem93-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem93-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem93-cap 9s infinite}
@keyframes Problem93-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem93-wrap *{animation:none !important}.Problem93-cap span:first-child{opacity:1}}
@keyframes Problem93-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem93-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem93-go{display:inline-block;animation:Problem93-slide 3s ease-in-out infinite}.Problem93-out{animation:Problem93-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem93-goal">Insert dots to form four valid IPv4 parts</div>
      <div className="Problem93-row"><span className="Problem93-box">25525511135</span><span className="Problem93-arrow Problem93-go">→</span><span className="Problem93-box Problem93-out">4 parts</span></div>
      <div className="Problem93-cap"><span style={{ animationDelay: '0s' }}>Choose three cut points</span><span style={{ animationDelay: '3s' }}>Each part is 0 to 255, no leading zero</span><span style={{ animationDelay: '6s' }}>Keep the valid splits</span></div>
    </div>
  );
}
