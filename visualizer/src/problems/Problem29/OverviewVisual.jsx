export default function OverviewVisual() {
  return (
    <div className="Problem29-wrap" role="img" aria-label="Divide using only doubling and subtraction">
      <style>{`
.Problem29-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem29-goal{font-weight:600;text-align:center;max-width:520px}
.Problem29-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem29-cell,.Problem29-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem29-box{min-width:90px}
.Problem29-arrow{color:var(--text-dim)}
.Problem29-grid{display:flex;flex-direction:column;gap:4px}
.Problem29-gr{display:flex;gap:4px;justify-content:center}
.Problem29-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem29-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem29-th{color:var(--text-dim);font-weight:600}
.Problem29-td{min-width:70px;text-align:center;font-family:monospace}
.Problem29-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem29-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem29-cap 9s infinite}
@keyframes Problem29-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem29-wrap *{animation:none !important}.Problem29-cap span:first-child{opacity:1}}
@keyframes Problem29-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem29-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem29-go{display:inline-block;animation:Problem29-slide 3s ease-in-out infinite}.Problem29-out{animation:Problem29-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem29-goal">Divide using only doubling and subtraction</div>
      <div className="Problem29-row"><span className="Problem29-box">22 / 3</span><span className="Problem29-arrow Problem29-go">→</span><span className="Problem29-box Problem29-out">7</span></div>
      <div className="Problem29-cap"><span style={{ animationDelay: '0s' }}>Double the divisor while it fits</span><span style={{ animationDelay: '3s' }}>Subtract the largest multiple</span><span style={{ animationDelay: '6s' }}>Add the matching power of two</span></div>
    </div>
  );
}
