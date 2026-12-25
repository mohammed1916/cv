export default function OverviewVisual() {
  return (
    <div className="Problem69-wrap" role="img" aria-label="Integer square root by searching a range">
      <style>{`
.Problem69-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem69-goal{font-weight:600;text-align:center;max-width:520px}
.Problem69-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem69-cell,.Problem69-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem69-box{min-width:90px}
.Problem69-arrow{color:var(--text-dim)}
.Problem69-grid{display:flex;flex-direction:column;gap:4px}
.Problem69-gr{display:flex;gap:4px;justify-content:center}
.Problem69-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem69-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem69-th{color:var(--text-dim);font-weight:600}
.Problem69-td{min-width:70px;text-align:center;font-family:monospace}
.Problem69-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem69-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem69-cap 9s infinite}
@keyframes Problem69-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem69-wrap *{animation:none !important}.Problem69-cap span:first-child{opacity:1}}
@keyframes Problem69-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem69-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem69-go{display:inline-block;animation:Problem69-slide 3s ease-in-out infinite}.Problem69-out{animation:Problem69-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem69-goal">Integer square root by searching a range</div>
      <div className="Problem69-row"><span className="Problem69-box">17</span><span className="Problem69-arrow Problem69-go">→</span><span className="Problem69-box Problem69-out">4</span></div>
      <div className="Problem69-cap"><span style={{ animationDelay: '0s' }}>Try a middle value</span><span style={{ animationDelay: '3s' }}>Square it and compare</span><span style={{ animationDelay: '6s' }}>Narrow the range</span></div>
    </div>
  );
}
