export default function OverviewVisual() {
  return (
    <div className="Problem202-wrap" role="img" aria-label="Does repeated digit-square sum reach 1?">
      <style>{`
.Problem202-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem202-goal{font-weight:600;text-align:center;max-width:520px}
.Problem202-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem202-cell,.Problem202-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem202-box{min-width:90px}
.Problem202-arrow{color:var(--text-dim)}
.Problem202-grid{display:flex;flex-direction:column;gap:4px}
.Problem202-gr{display:flex;gap:4px;justify-content:center}
.Problem202-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem202-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem202-th{color:var(--text-dim);font-weight:600}
.Problem202-td{min-width:70px;text-align:center;font-family:monospace}
.Problem202-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem202-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem202-cap 9s infinite}
@keyframes Problem202-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem202-wrap *{animation:none !important}.Problem202-cap span:first-child{opacity:1}}
@keyframes Problem202-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem202-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem202-go{display:inline-block;animation:Problem202-slide 3s ease-in-out infinite}.Problem202-out{animation:Problem202-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem202-goal">Does repeated digit-square sum reach 1?</div>
      <div className="Problem202-row"><span className="Problem202-box">19</span><span className="Problem202-arrow Problem202-go">→</span><span className="Problem202-box Problem202-out">happy</span></div>
      <div className="Problem202-cap"><span style={{ animationDelay: '0s' }}>Replace n by the sum of its digit squares</span><span style={{ animationDelay: '3s' }}>Reaching 1 means happy</span><span style={{ animationDelay: '6s' }}>A repeated value means unhappy</span></div>
    </div>
  );
}
