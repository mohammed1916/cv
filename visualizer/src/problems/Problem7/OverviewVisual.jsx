export default function OverviewVisual() {
  return (
    <div className="Problem7-wrap" role="img" aria-label="Reverse the digits and reject 32-bit overflow">
      <style>{`
.Problem7-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem7-goal{font-weight:600;text-align:center;max-width:520px}
.Problem7-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem7-cell,.Problem7-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem7-box{min-width:90px}
.Problem7-arrow{color:var(--text-dim)}
.Problem7-grid{display:flex;flex-direction:column;gap:4px}
.Problem7-gr{display:flex;gap:4px;justify-content:center}
.Problem7-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem7-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem7-th{color:var(--text-dim);font-weight:600}
.Problem7-td{min-width:70px;text-align:center;font-family:monospace}
.Problem7-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem7-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem7-cap 9s infinite}
@keyframes Problem7-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem7-wrap *{animation:none !important}.Problem7-cap span:first-child{opacity:1}}
@keyframes Problem7-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem7-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem7-go{display:inline-block;animation:Problem7-slide 3s ease-in-out infinite}.Problem7-out{animation:Problem7-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem7-goal">Reverse the digits and reject 32-bit overflow</div>
      <div className="Problem7-row"><span className="Problem7-box">-1234</span><span className="Problem7-arrow Problem7-go">→</span><span className="Problem7-box Problem7-out">-4321</span></div>
      <div className="Problem7-cap"><span style={{ animationDelay: '0s' }}>Peel off the last digit</span><span style={{ animationDelay: '3s' }}>Append it to the reversed value</span><span style={{ animationDelay: '6s' }}>Return 0 if it leaves the 32-bit range</span></div>
    </div>
  );
}
