export default function OverviewVisual() {
  return (
    <div className="Problem9-wrap" role="img" aria-label="Palindrome test on an integer, without strings">
      <style>{`
.Problem9-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem9-goal{font-weight:600;text-align:center;max-width:520px}
.Problem9-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem9-cell,.Problem9-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem9-box{min-width:90px}
.Problem9-arrow{color:var(--text-dim)}
.Problem9-grid{display:flex;flex-direction:column;gap:4px}
.Problem9-gr{display:flex;gap:4px;justify-content:center}
.Problem9-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem9-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem9-th{color:var(--text-dim);font-weight:600}
.Problem9-td{min-width:70px;text-align:center;font-family:monospace}
.Problem9-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem9-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem9-cap 9s infinite}
@keyframes Problem9-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem9-wrap *{animation:none !important}.Problem9-cap span:first-child{opacity:1}}
@keyframes Problem9-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem9-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem9-go{display:inline-block;animation:Problem9-slide 3s ease-in-out infinite}.Problem9-out{animation:Problem9-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem9-goal">Palindrome test on an integer, without strings</div>
      <div className="Problem9-row"><span className="Problem9-box">12321</span><span className="Problem9-arrow Problem9-go">→</span><span className="Problem9-box Problem9-out">true</span></div>
      <div className="Problem9-cap"><span style={{ animationDelay: '0s' }}>Take the lowest digit</span><span style={{ animationDelay: '3s' }}>Take the highest digit with a divisor</span><span style={{ animationDelay: '6s' }}>Compare, then drop both ends</span></div>
    </div>
  );
}
