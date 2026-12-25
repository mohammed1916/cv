export default function OverviewVisual() {
  return (
    <div className="Problem205-wrap" role="img" aria-label="Are two strings isomorphic?">
      <style>{`
.Problem205-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem205-goal{font-weight:600;text-align:center;max-width:520px}
.Problem205-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem205-cell,.Problem205-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem205-box{min-width:90px}
.Problem205-arrow{color:var(--text-dim)}
.Problem205-grid{display:flex;flex-direction:column;gap:4px}
.Problem205-gr{display:flex;gap:4px;justify-content:center}
.Problem205-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem205-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem205-th{color:var(--text-dim);font-weight:600}
.Problem205-td{min-width:70px;text-align:center;font-family:monospace}
.Problem205-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem205-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem205-cap 9s infinite}
@keyframes Problem205-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem205-wrap *{animation:none !important}.Problem205-cap span:first-child{opacity:1}}
@keyframes Problem205-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem205-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem205-go{display:inline-block;animation:Problem205-slide 3s ease-in-out infinite}.Problem205-out{animation:Problem205-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem205-goal">Are two strings isomorphic?</div>
      <div className="Problem205-row"><span className="Problem205-box">egg / add</span><span className="Problem205-arrow Problem205-go">→</span><span className="Problem205-box Problem205-out">true</span></div>
      <div className="Problem205-cap"><span style={{ animationDelay: '0s' }}>Map each letter to a partner</span><span style={{ animationDelay: '3s' }}>The mapping must be one-to-one</span><span style={{ animationDelay: '6s' }}>Check both directions</span></div>
    </div>
  );
}
