export default function OverviewVisual() {
  return (
    <div className="Problem165-wrap" role="img" aria-label="Compare dotted version numbers">
      <style>{`
.Problem165-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem165-goal{font-weight:600;text-align:center;max-width:520px}
.Problem165-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem165-cell,.Problem165-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem165-box{min-width:90px}
.Problem165-arrow{color:var(--text-dim)}
.Problem165-grid{display:flex;flex-direction:column;gap:4px}
.Problem165-gr{display:flex;gap:4px;justify-content:center}
.Problem165-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem165-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem165-th{color:var(--text-dim);font-weight:600}
.Problem165-td{min-width:70px;text-align:center;font-family:monospace}
.Problem165-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem165-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem165-cap 9s infinite}
@keyframes Problem165-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem165-wrap *{animation:none !important}.Problem165-cap span:first-child{opacity:1}}
@keyframes Problem165-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem165-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem165-go{display:inline-block;animation:Problem165-slide 3s ease-in-out infinite}.Problem165-out{animation:Problem165-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem165-goal">Compare dotted version numbers</div>
      <div className="Problem165-row"><span className="Problem165-box">1.2 vs 1.10</span><span className="Problem165-arrow Problem165-go">→</span><span className="Problem165-box Problem165-out">-1</span></div>
      <div className="Problem165-cap"><span style={{ animationDelay: '0s' }}>Split by dots</span><span style={{ animationDelay: '3s' }}>A missing part counts as 0</span><span style={{ animationDelay: '6s' }}>The first unequal part decides</span></div>
    </div>
  );
}
