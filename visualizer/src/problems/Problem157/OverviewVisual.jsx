export default function OverviewVisual() {
  return (
    <div className="Problem157-wrap" role="img" aria-label="Build read(n) on top of read4">
      <style>{`
.Problem157-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem157-goal{font-weight:600;text-align:center;max-width:520px}
.Problem157-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem157-cell,.Problem157-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem157-box{min-width:90px}
.Problem157-arrow{color:var(--text-dim)}
.Problem157-grid{display:flex;flex-direction:column;gap:4px}
.Problem157-gr{display:flex;gap:4px;justify-content:center}
.Problem157-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem157-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem157-th{color:var(--text-dim);font-weight:600}
.Problem157-td{min-width:70px;text-align:center;font-family:monospace}
.Problem157-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem157-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem157-cap 9s infinite}
@keyframes Problem157-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem157-wrap *{animation:none !important}.Problem157-cap span:first-child{opacity:1}}
@keyframes Problem157-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem157-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem157-go{display:inline-block;animation:Problem157-slide 3s ease-in-out infinite}.Problem157-out{animation:Problem157-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem157-goal">Build read(n) on top of read4</div>
      <div className="Problem157-row"><span className="Problem157-box">file, n</span><span className="Problem157-arrow Problem157-go">→</span><span className="Problem157-box Problem157-out">characters read</span></div>
      <div className="Problem157-cap"><span style={{ animationDelay: '0s' }}>Call read4 into a buffer</span><span style={{ animationDelay: '3s' }}>Copy only what n needs</span><span style={{ animationDelay: '6s' }}>Stop at end of file</span></div>
    </div>
  );
}
