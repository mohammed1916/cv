export default function OverviewVisual() {
  return (
    <div className="Problem10-wrap" role="img" aria-label="Match text against a pattern with . and *">
      <style>{`
.Problem10-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem10-goal{font-weight:600;text-align:center;max-width:520px}
.Problem10-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem10-cell,.Problem10-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem10-box{min-width:90px}
.Problem10-arrow{color:var(--text-dim)}
.Problem10-grid{display:flex;flex-direction:column;gap:4px}
.Problem10-gr{display:flex;gap:4px;justify-content:center}
.Problem10-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem10-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem10-th{color:var(--text-dim);font-weight:600}
.Problem10-td{min-width:70px;text-align:center;font-family:monospace}
.Problem10-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem10-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem10-cap 9s infinite}
@keyframes Problem10-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem10-wrap *{animation:none !important}.Problem10-cap span:first-child{opacity:1}}
@keyframes Problem10-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem10-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem10-go{display:inline-block;animation:Problem10-slide 3s ease-in-out infinite}.Problem10-out{animation:Problem10-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem10-goal">Match text against a pattern with . and *</div>
      <div className="Problem10-row"><span className="Problem10-box">text + pattern</span><span className="Problem10-arrow Problem10-go">→</span><span className="Problem10-box Problem10-out">match?</span></div>
      <div className="Problem10-cap"><span style={{ animationDelay: '0s' }}>Read the pattern token by token</span><span style={{ animationDelay: '3s' }}>A star repeats the token before it</span><span style={{ animationDelay: '6s' }}>Fill a table of matched prefixes</span></div>
    </div>
  );
}
