export default function OverviewVisual() {
  return (
    <div className="Problem172-wrap" role="img" aria-label="Trailing zeros of n factorial">
      <style>{`
.Problem172-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem172-goal{font-weight:600;text-align:center;max-width:520px}
.Problem172-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem172-cell,.Problem172-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem172-box{min-width:90px}
.Problem172-arrow{color:var(--text-dim)}
.Problem172-grid{display:flex;flex-direction:column;gap:4px}
.Problem172-gr{display:flex;gap:4px;justify-content:center}
.Problem172-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem172-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem172-th{color:var(--text-dim);font-weight:600}
.Problem172-td{min-width:70px;text-align:center;font-family:monospace}
.Problem172-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem172-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem172-cap 9s infinite}
@keyframes Problem172-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem172-wrap *{animation:none !important}.Problem172-cap span:first-child{opacity:1}}
@keyframes Problem172-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem172-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem172-go{display:inline-block;animation:Problem172-slide 3s ease-in-out infinite}.Problem172-out{animation:Problem172-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem172-goal">Trailing zeros of n factorial</div>
      <div className="Problem172-row"><span className="Problem172-box">n = 25</span><span className="Problem172-arrow Problem172-go">→</span><span className="Problem172-box Problem172-out">6</span></div>
      <div className="Problem172-cap"><span style={{ animationDelay: '0s' }}>Each 5 pairs with a 2 to make a zero</span><span style={{ animationDelay: '3s' }}>Count the fives in n</span><span style={{ animationDelay: '6s' }}>Sum n/5 + n/25 + ...</span></div>
    </div>
  );
}
