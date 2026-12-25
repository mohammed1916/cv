export default function OverviewVisual() {
  return (
    <div className="Problem43-wrap" role="img" aria-label="Multiply two digit strings without int conversion">
      <style>{`
.Problem43-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem43-goal{font-weight:600;text-align:center;max-width:520px}
.Problem43-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem43-cell,.Problem43-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem43-box{min-width:90px}
.Problem43-arrow{color:var(--text-dim)}
.Problem43-grid{display:flex;flex-direction:column;gap:4px}
.Problem43-gr{display:flex;gap:4px;justify-content:center}
.Problem43-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem43-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem43-th{color:var(--text-dim);font-weight:600}
.Problem43-td{min-width:70px;text-align:center;font-family:monospace}
.Problem43-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem43-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem43-cap 9s infinite}
@keyframes Problem43-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem43-wrap *{animation:none !important}.Problem43-cap span:first-child{opacity:1}}
@keyframes Problem43-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem43-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem43-go{display:inline-block;animation:Problem43-slide 3s ease-in-out infinite}.Problem43-out{animation:Problem43-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem43-goal">Multiply two digit strings without int conversion</div>
      <div className="Problem43-row"><span className="Problem43-box">12 x 34</span><span className="Problem43-arrow Problem43-go">→</span><span className="Problem43-box Problem43-out">408</span></div>
      <div className="Problem43-cap"><span style={{ animationDelay: '0s' }}>Multiply each digit pair</span><span style={{ animationDelay: '3s' }}>Add into a position array</span><span style={{ animationDelay: '6s' }}>Carry to form the digits</span></div>
    </div>
  );
}
