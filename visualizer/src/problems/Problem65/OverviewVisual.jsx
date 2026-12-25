export default function OverviewVisual() {
  return (
    <div className="Problem65-wrap" role="img" aria-label="Check a decimal with optional sign, dot and exponent">
      <style>{`
.Problem65-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem65-goal{font-weight:600;text-align:center;max-width:520px}
.Problem65-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem65-cell,.Problem65-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem65-box{min-width:90px}
.Problem65-arrow{color:var(--text-dim)}
.Problem65-grid{display:flex;flex-direction:column;gap:4px}
.Problem65-gr{display:flex;gap:4px;justify-content:center}
.Problem65-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem65-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem65-th{color:var(--text-dim);font-weight:600}
.Problem65-td{min-width:70px;text-align:center;font-family:monospace}
.Problem65-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem65-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem65-cap 9s infinite}
@keyframes Problem65-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem65-wrap *{animation:none !important}.Problem65-cap span:first-child{opacity:1}}
@keyframes Problem65-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem65-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem65-go{display:inline-block;animation:Problem65-slide 3s ease-in-out infinite}.Problem65-out{animation:Problem65-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem65-goal">Check a decimal with optional sign, dot and exponent</div>
      <div className="Problem65-row"><span className="Problem65-box">+3.5e-2</span><span className="Problem65-arrow Problem65-go">→</span><span className="Problem65-box Problem65-out">valid</span></div>
      <div className="Problem65-cap"><span style={{ animationDelay: '0s' }}>Optional sign, then digits or a dot</span><span style={{ animationDelay: '3s' }}>An exponent needs digits on both sides</span><span style={{ animationDelay: '6s' }}>The whole string must match</span></div>
    </div>
  );
}
