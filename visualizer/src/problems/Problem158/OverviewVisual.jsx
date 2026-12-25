export default function OverviewVisual() {
  return (
    <div className="Problem158-wrap" role="img" aria-label="read(n) called many times, keeping leftovers">
      <style>{`
.Problem158-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem158-goal{font-weight:600;text-align:center;max-width:520px}
.Problem158-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem158-cell,.Problem158-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem158-box{min-width:90px}
.Problem158-arrow{color:var(--text-dim)}
.Problem158-grid{display:flex;flex-direction:column;gap:4px}
.Problem158-gr{display:flex;gap:4px;justify-content:center}
.Problem158-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem158-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem158-th{color:var(--text-dim);font-weight:600}
.Problem158-td{min-width:70px;text-align:center;font-family:monospace}
.Problem158-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem158-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem158-cap 9s infinite}
@keyframes Problem158-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem158-wrap *{animation:none !important}.Problem158-cap span:first-child{opacity:1}}
@keyframes Problem158-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem158-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem158-go{display:inline-block;animation:Problem158-slide 3s ease-in-out infinite}.Problem158-out{animation:Problem158-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem158-goal">read(n) called many times, keeping leftovers</div>
      <div className="Problem158-row"><span className="Problem158-box">file, calls</span><span className="Problem158-arrow Problem158-go">→</span><span className="Problem158-box Problem158-out">characters per call</span></div>
      <div className="Problem158-cap"><span style={{ animationDelay: '0s' }}>Keep leftover characters</span><span style={{ animationDelay: '3s' }}>Serve the next call from them first</span><span style={{ animationDelay: '6s' }}>Refill from read4 when empty</span></div>
    </div>
  );
}
