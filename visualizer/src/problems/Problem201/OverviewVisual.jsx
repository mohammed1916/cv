export default function OverviewVisual() {
  return (
    <div className="Problem201-wrap" role="img" aria-label="Bitwise AND of every integer in a range">
      <style>{`
.Problem201-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem201-goal{font-weight:600;text-align:center;max-width:520px}
.Problem201-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem201-cell,.Problem201-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem201-box{min-width:90px}
.Problem201-arrow{color:var(--text-dim)}
.Problem201-grid{display:flex;flex-direction:column;gap:4px}
.Problem201-gr{display:flex;gap:4px;justify-content:center}
.Problem201-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem201-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem201-th{color:var(--text-dim);font-weight:600}
.Problem201-td{min-width:70px;text-align:center;font-family:monospace}
.Problem201-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem201-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem201-cap 9s infinite}
@keyframes Problem201-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem201-wrap *{animation:none !important}.Problem201-cap span:first-child{opacity:1}}
@keyframes Problem201-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem201-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem201-go{display:inline-block;animation:Problem201-slide 3s ease-in-out infinite}.Problem201-out{animation:Problem201-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem201-goal">Bitwise AND of every integer in a range</div>
      <div className="Problem201-row"><span className="Problem201-box">[5, 7]</span><span className="Problem201-arrow Problem201-go">→</span><span className="Problem201-box Problem201-out">4</span></div>
      <div className="Problem201-cap"><span style={{ animationDelay: '0s' }}>Shift both ends right until equal</span><span style={{ animationDelay: '3s' }}>Count the shifts made</span><span style={{ animationDelay: '6s' }}>Shift back left</span></div>
    </div>
  );
}
