export default function OverviewVisual() {
  return (
    <div className="Problem87-wrap" role="img" aria-label="Is one string a scramble of the other?">
      <style>{`
.Problem87-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem87-goal{font-weight:600;text-align:center;max-width:520px}
.Problem87-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem87-cell,.Problem87-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem87-box{min-width:90px}
.Problem87-arrow{color:var(--text-dim)}
.Problem87-grid{display:flex;flex-direction:column;gap:4px}
.Problem87-gr{display:flex;gap:4px;justify-content:center}
.Problem87-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem87-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem87-th{color:var(--text-dim);font-weight:600}
.Problem87-td{min-width:70px;text-align:center;font-family:monospace}
.Problem87-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem87-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem87-cap 9s infinite}
@keyframes Problem87-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem87-wrap *{animation:none !important}.Problem87-cap span:first-child{opacity:1}}
@keyframes Problem87-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem87-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem87-go{display:inline-block;animation:Problem87-slide 3s ease-in-out infinite}.Problem87-out{animation:Problem87-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem87-goal">Is one string a scramble of the other?</div>
      <div className="Problem87-row"><span className="Problem87-box">tower / wotre</span><span className="Problem87-arrow Problem87-go">→</span><span className="Problem87-box Problem87-out">yes or no</span></div>
      <div className="Problem87-cap"><span style={{ animationDelay: '0s' }}>Split both at the same length</span><span style={{ animationDelay: '3s' }}>Try both orders, swapped or not</span><span style={{ animationDelay: '6s' }}>Memoize matching halves</span></div>
    </div>
  );
}
