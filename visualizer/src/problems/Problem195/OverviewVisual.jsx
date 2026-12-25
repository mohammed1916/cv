export default function OverviewVisual() {
  return (
    <div className="Problem195-wrap" role="img" aria-label="Print only the tenth line of a file">
      <style>{`
.Problem195-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem195-goal{font-weight:600;text-align:center;max-width:520px}
.Problem195-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem195-cell,.Problem195-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem195-box{min-width:90px}
.Problem195-arrow{color:var(--text-dim)}
.Problem195-grid{display:flex;flex-direction:column;gap:4px}
.Problem195-gr{display:flex;gap:4px;justify-content:center}
.Problem195-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem195-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem195-th{color:var(--text-dim);font-weight:600}
.Problem195-td{min-width:70px;text-align:center;font-family:monospace}
.Problem195-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem195-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem195-cap 9s infinite}
@keyframes Problem195-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem195-wrap *{animation:none !important}.Problem195-cap span:first-child{opacity:1}}
@keyframes Problem195-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem195-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem195-go{display:inline-block;animation:Problem195-slide 3s ease-in-out infinite}.Problem195-out{animation:Problem195-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem195-goal">Print only the tenth line of a file</div>
      <div className="Problem195-row"><span className="Problem195-box">file lines</span><span className="Problem195-arrow Problem195-go">→</span><span className="Problem195-box Problem195-out">line 10</span></div>
      <div className="Problem195-cap"><span style={{ animationDelay: '0s' }}>Count lines as you read</span><span style={{ animationDelay: '3s' }}>Print the tenth</span><span style={{ animationDelay: '6s' }}>Print nothing if there are too few</span></div>
    </div>
  );
}
