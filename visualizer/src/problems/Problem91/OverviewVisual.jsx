export default function OverviewVisual() {
  return (
    <div className="Problem91-wrap" role="img" aria-label="Count ways to decode digits as letters">
      <style>{`
.Problem91-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem91-goal{font-weight:600;text-align:center;max-width:520px}
.Problem91-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem91-cell,.Problem91-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem91-box{min-width:90px}
.Problem91-arrow{color:var(--text-dim)}
.Problem91-grid{display:flex;flex-direction:column;gap:4px}
.Problem91-gr{display:flex;gap:4px;justify-content:center}
.Problem91-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem91-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem91-th{color:var(--text-dim);font-weight:600}
.Problem91-td{min-width:70px;text-align:center;font-family:monospace}
.Problem91-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem91-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem91-cap 9s infinite}
@keyframes Problem91-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem91-wrap *{animation:none !important}.Problem91-cap span:first-child{opacity:1}}
@keyframes Problem91-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem91-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem91-go{display:inline-block;animation:Problem91-slide 3s ease-in-out infinite}.Problem91-out{animation:Problem91-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem91-goal">Count ways to decode digits as letters</div>
      <div className="Problem91-row"><span className="Problem91-box">226</span><span className="Problem91-arrow Problem91-go">→</span><span className="Problem91-box Problem91-out">3</span></div>
      <div className="Problem91-cap"><span style={{ animationDelay: '0s' }}>Take one digit or two</span><span style={{ animationDelay: '3s' }}>Check it maps to a letter</span><span style={{ animationDelay: '6s' }}>Add ways from both choices</span></div>
    </div>
  );
}
