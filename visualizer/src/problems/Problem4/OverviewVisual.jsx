export default function OverviewVisual() {
  return (
    <div className="Problem4-wrap" role="img" aria-label="Median of two sorted arrays in log time">
      <style>{`
.Problem4-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem4-goal{font-weight:600;text-align:center;max-width:520px}
.Problem4-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem4-cell,.Problem4-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem4-box{min-width:90px}
.Problem4-arrow{color:var(--text-dim)}
.Problem4-grid{display:flex;flex-direction:column;gap:4px}
.Problem4-gr{display:flex;gap:4px;justify-content:center}
.Problem4-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem4-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem4-th{color:var(--text-dim);font-weight:600}
.Problem4-td{min-width:70px;text-align:center;font-family:monospace}
.Problem4-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem4-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem4-cap 9s infinite}
@keyframes Problem4-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem4-wrap *{animation:none !important}.Problem4-cap span:first-child{opacity:1}}
@keyframes Problem4-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem4-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem4-go{display:inline-block;animation:Problem4-slide 3s ease-in-out infinite}.Problem4-out{animation:Problem4-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem4-goal">Median of two sorted arrays in log time</div>
      <div className="Problem4-row"><span className="Problem4-box">two sorted arrays</span><span className="Problem4-arrow Problem4-go">→</span><span className="Problem4-box Problem4-out">median</span></div>
      <div className="Problem4-cap"><span style={{ animationDelay: '0s' }}>Cut both arrays at a matching point</span><span style={{ animationDelay: '3s' }}>Compare the values beside each cut</span><span style={{ animationDelay: '6s' }}>The median sits on the boundary</span></div>
    </div>
  );
}
