export default function OverviewVisual() {
  return (
    <div className="Problem190-wrap" role="img" aria-label="Reverse the bits of a 32-bit number">
      <style>{`
.Problem190-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem190-goal{font-weight:600;text-align:center;max-width:520px}
.Problem190-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem190-cell,.Problem190-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem190-box{min-width:90px}
.Problem190-arrow{color:var(--text-dim)}
.Problem190-grid{display:flex;flex-direction:column;gap:4px}
.Problem190-gr{display:flex;gap:4px;justify-content:center}
.Problem190-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem190-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem190-th{color:var(--text-dim);font-weight:600}
.Problem190-td{min-width:70px;text-align:center;font-family:monospace}
.Problem190-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem190-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem190-cap 9s infinite}
@keyframes Problem190-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem190-wrap *{animation:none !important}.Problem190-cap span:first-child{opacity:1}}
@keyframes Problem190-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem190-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem190-go{display:inline-block;animation:Problem190-slide 3s ease-in-out infinite}.Problem190-out{animation:Problem190-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem190-goal">Reverse the bits of a 32-bit number</div>
      <div className="Problem190-row"><span className="Problem190-box">1011</span><span className="Problem190-arrow Problem190-go">→</span><span className="Problem190-box Problem190-out">1101 (in the high bits)</span></div>
      <div className="Problem190-cap"><span style={{ animationDelay: '0s' }}>Take the lowest bit</span><span style={{ animationDelay: '3s' }}>Shift it into the result</span><span style={{ animationDelay: '6s' }}>Repeat for all 32 bits</span></div>
    </div>
  );
}
