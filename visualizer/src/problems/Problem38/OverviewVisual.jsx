export default function OverviewVisual() {
  return (
    <div className="Problem38-wrap" role="img" aria-label="Describe the previous term by counting runs">
      <style>{`
.Problem38-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem38-goal{font-weight:600;text-align:center;max-width:520px}
.Problem38-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem38-cell,.Problem38-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem38-box{min-width:90px}
.Problem38-arrow{color:var(--text-dim)}
.Problem38-grid{display:flex;flex-direction:column;gap:4px}
.Problem38-gr{display:flex;gap:4px;justify-content:center}
.Problem38-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem38-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem38-th{color:var(--text-dim);font-weight:600}
.Problem38-td{min-width:70px;text-align:center;font-family:monospace}
.Problem38-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem38-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem38-cap 9s infinite}
@keyframes Problem38-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem38-wrap *{animation:none !important}.Problem38-cap span:first-child{opacity:1}}
@keyframes Problem38-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem38-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem38-go{display:inline-block;animation:Problem38-slide 3s ease-in-out infinite}.Problem38-out{animation:Problem38-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem38-goal">Describe the previous term by counting runs</div>
      <div className="Problem38-row"><span className="Problem38-box">2 2 2 1</span><span className="Problem38-arrow Problem38-go">→</span><span className="Problem38-box Problem38-out">3 2 1 1</span></div>
      <div className="Problem38-cap"><span style={{ animationDelay: '0s' }}>Group equal neighbours</span><span style={{ animationDelay: '3s' }}>Say the count, then the digit</span><span style={{ animationDelay: '6s' }}>Repeat for the next term</span></div>
    </div>
  );
}
