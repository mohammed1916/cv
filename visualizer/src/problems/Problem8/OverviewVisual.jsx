export default function OverviewVisual() {
  return (
    <div className="Problem8-wrap" role="img" aria-label="Parse a leading integer, clamping at the limits">
      <style>{`
.Problem8-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem8-goal{font-weight:600;text-align:center;max-width:520px}
.Problem8-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem8-cell,.Problem8-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem8-box{min-width:90px}
.Problem8-arrow{color:var(--text-dim)}
.Problem8-grid{display:flex;flex-direction:column;gap:4px}
.Problem8-gr{display:flex;gap:4px;justify-content:center}
.Problem8-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem8-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem8-th{color:var(--text-dim);font-weight:600}
.Problem8-td{min-width:70px;text-align:center;font-family:monospace}
.Problem8-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem8-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem8-cap 9s infinite}
@keyframes Problem8-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem8-wrap *{animation:none !important}.Problem8-cap span:first-child{opacity:1}}
@keyframes Problem8-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem8-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem8-go{display:inline-block;animation:Problem8-slide 3s ease-in-out infinite}.Problem8-out{animation:Problem8-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem8-goal">Parse a leading integer, clamping at the limits</div>
      <div className="Problem8-row"><span className="Problem8-box">  -42abc</span><span className="Problem8-arrow Problem8-go">→</span><span className="Problem8-box Problem8-out">-42</span></div>
      <div className="Problem8-cap"><span style={{ animationDelay: '0s' }}>Skip leading spaces</span><span style={{ animationDelay: '3s' }}>Read one optional sign</span><span style={{ animationDelay: '6s' }}>Read digits until a non-digit, then clamp</span></div>
    </div>
  );
}
