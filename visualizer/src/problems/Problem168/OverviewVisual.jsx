export default function OverviewVisual() {
  return (
    <div className="Problem168-wrap" role="img" aria-label="Column number to spreadsheet title">
      <style>{`
.Problem168-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem168-goal{font-weight:600;text-align:center;max-width:520px}
.Problem168-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem168-cell,.Problem168-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem168-box{min-width:90px}
.Problem168-arrow{color:var(--text-dim)}
.Problem168-grid{display:flex;flex-direction:column;gap:4px}
.Problem168-gr{display:flex;gap:4px;justify-content:center}
.Problem168-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem168-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem168-th{color:var(--text-dim);font-weight:600}
.Problem168-td{min-width:70px;text-align:center;font-family:monospace}
.Problem168-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem168-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem168-cap 9s infinite}
@keyframes Problem168-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem168-wrap *{animation:none !important}.Problem168-cap span:first-child{opacity:1}}
@keyframes Problem168-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem168-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem168-go{display:inline-block;animation:Problem168-slide 3s ease-in-out infinite}.Problem168-out{animation:Problem168-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem168-goal">Column number to spreadsheet title</div>
      <div className="Problem168-row"><span className="Problem168-box">28</span><span className="Problem168-arrow Problem168-go">→</span><span className="Problem168-box Problem168-out">AB</span></div>
      <div className="Problem168-cap"><span style={{ animationDelay: '0s' }}>Take the remainder in base 26</span><span style={{ animationDelay: '3s' }}>Map 1 to A, 0 to Z</span><span style={{ animationDelay: '6s' }}>Divide and repeat</span></div>
    </div>
  );
}
