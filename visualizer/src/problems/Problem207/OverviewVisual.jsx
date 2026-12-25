export default function OverviewVisual() {
  return (
    <div className="Problem207-wrap" role="img" aria-label="Can every course be finished given prerequisites?">
      <style>{`
.Problem207-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem207-goal{font-weight:600;text-align:center;max-width:520px}
.Problem207-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem207-cell,.Problem207-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem207-box{min-width:90px}
.Problem207-arrow{color:var(--text-dim)}
.Problem207-grid{display:flex;flex-direction:column;gap:4px}
.Problem207-gr{display:flex;gap:4px;justify-content:center}
.Problem207-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem207-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem207-th{color:var(--text-dim);font-weight:600}
.Problem207-td{min-width:70px;text-align:center;font-family:monospace}
.Problem207-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem207-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem207-cap 9s infinite}
@keyframes Problem207-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem207-wrap *{animation:none !important}.Problem207-cap span:first-child{opacity:1}}
@keyframes Problem207-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem207-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem207-go{display:inline-block;animation:Problem207-slide 3s ease-in-out infinite}.Problem207-out{animation:Problem207-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem207-goal">Can every course be finished given prerequisites?</div>
      <div className="Problem207-row"><span className="Problem207-box">courses and prerequisite pairs</span><span className="Problem207-arrow Problem207-go">→</span><span className="Problem207-box Problem207-out">yes or no</span></div>
      <div className="Problem207-cap"><span style={{ animationDelay: '0s' }}>Count prerequisites per course</span><span style={{ animationDelay: '3s' }}>Take courses with none left</span><span style={{ animationDelay: '6s' }}>A cycle means impossible</span></div>
    </div>
  );
}
