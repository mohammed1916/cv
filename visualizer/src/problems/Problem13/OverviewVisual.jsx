export default function OverviewVisual() {
  return (
    <div className="Problem13-wrap" role="img" aria-label="Roman numeral back to an integer">
      <style>{`
.Problem13-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem13-goal{font-weight:600;text-align:center;max-width:520px}
.Problem13-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem13-cell,.Problem13-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem13-box{min-width:90px}
.Problem13-arrow{color:var(--text-dim)}
.Problem13-grid{display:flex;flex-direction:column;gap:4px}
.Problem13-gr{display:flex;gap:4px;justify-content:center}
.Problem13-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem13-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem13-th{color:var(--text-dim);font-weight:600}
.Problem13-td{min-width:70px;text-align:center;font-family:monospace}
.Problem13-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem13-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem13-cap 9s infinite}
@keyframes Problem13-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem13-wrap *{animation:none !important}.Problem13-cap span:first-child{opacity:1}}
@keyframes Problem13-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem13-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem13-go{display:inline-block;animation:Problem13-slide 3s ease-in-out infinite}.Problem13-out{animation:Problem13-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem13-goal">Roman numeral back to an integer</div>
      <div className="Problem13-row"><span className="Problem13-box">XLIX</span><span className="Problem13-arrow Problem13-go">→</span><span className="Problem13-box Problem13-out">49</span></div>
      <div className="Problem13-cap"><span style={{ animationDelay: '0s' }}>Read each symbol</span><span style={{ animationDelay: '3s' }}>Subtract if a larger symbol follows</span><span style={{ animationDelay: '6s' }}>Otherwise add it</span></div>
    </div>
  );
}
