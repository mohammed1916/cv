export default function OverviewVisual() {
  return (
    <div className="Problem50-wrap" role="img" aria-label="Raise x to a power that may be negative">
      <style>{`
.Problem50-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem50-goal{font-weight:600;text-align:center;max-width:520px}
.Problem50-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem50-cell,.Problem50-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem50-box{min-width:90px}
.Problem50-arrow{color:var(--text-dim)}
.Problem50-grid{display:flex;flex-direction:column;gap:4px}
.Problem50-gr{display:flex;gap:4px;justify-content:center}
.Problem50-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem50-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem50-th{color:var(--text-dim);font-weight:600}
.Problem50-td{min-width:70px;text-align:center;font-family:monospace}
.Problem50-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem50-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem50-cap 9s infinite}
@keyframes Problem50-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem50-wrap *{animation:none !important}.Problem50-cap span:first-child{opacity:1}}
@keyframes Problem50-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem50-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem50-go{display:inline-block;animation:Problem50-slide 3s ease-in-out infinite}.Problem50-out{animation:Problem50-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem50-goal">Raise x to a power that may be negative</div>
      <div className="Problem50-row"><span className="Problem50-box">x = 3, n = -2</span><span className="Problem50-arrow Problem50-go">→</span><span className="Problem50-box Problem50-out">1/9</span></div>
      <div className="Problem50-cap"><span style={{ animationDelay: '0s' }}>Square the base while halving n</span><span style={{ animationDelay: '3s' }}>Multiply in when the bit is set</span><span style={{ animationDelay: '6s' }}>Invert the result when n is negative</span></div>
    </div>
  );
}
