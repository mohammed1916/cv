export default function OverviewVisual() {
  return (
    <div className="Problem71-wrap" role="img" aria-label="Simplify a Unix path with a stack">
      <style>{`
.Problem71-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem71-goal{font-weight:600;text-align:center;max-width:520px}
.Problem71-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem71-cell,.Problem71-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem71-box{min-width:90px}
.Problem71-arrow{color:var(--text-dim)}
.Problem71-grid{display:flex;flex-direction:column;gap:4px}
.Problem71-gr{display:flex;gap:4px;justify-content:center}
.Problem71-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem71-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem71-th{color:var(--text-dim);font-weight:600}
.Problem71-td{min-width:70px;text-align:center;font-family:monospace}
.Problem71-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem71-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem71-cap 9s infinite}
@keyframes Problem71-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem71-wrap *{animation:none !important}.Problem71-cap span:first-child{opacity:1}}
@keyframes Problem71-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem71-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem71-go{display:inline-block;animation:Problem71-slide 3s ease-in-out infinite}.Problem71-out{animation:Problem71-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem71-goal">Simplify a Unix path with a stack</div>
      <div className="Problem71-row"><span className="Problem71-box">/a/./b/../c//</span><span className="Problem71-arrow Problem71-go">→</span><span className="Problem71-box Problem71-out">/a/c</span></div>
      <div className="Problem71-cap"><span style={{ animationDelay: '0s' }}>Split by slashes</span><span style={{ animationDelay: '3s' }}>Skip empty and dot parts</span><span style={{ animationDelay: '6s' }}>A double dot pops the stack</span></div>
    </div>
  );
}
