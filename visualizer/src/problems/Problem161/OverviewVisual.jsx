export default function OverviewVisual() {
  return (
    <div className="Problem161-wrap" role="img" aria-label="Exactly one insert, delete or replace apart?">
      <style>{`
.Problem161-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem161-goal{font-weight:600;text-align:center;max-width:520px}
.Problem161-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem161-cell,.Problem161-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem161-box{min-width:90px}
.Problem161-arrow{color:var(--text-dim)}
.Problem161-grid{display:flex;flex-direction:column;gap:4px}
.Problem161-gr{display:flex;gap:4px;justify-content:center}
.Problem161-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem161-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem161-th{color:var(--text-dim);font-weight:600}
.Problem161-td{min-width:70px;text-align:center;font-family:monospace}
.Problem161-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem161-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem161-cap 9s infinite}
@keyframes Problem161-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem161-wrap *{animation:none !important}.Problem161-cap span:first-child{opacity:1}}
@keyframes Problem161-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem161-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem161-go{display:inline-block;animation:Problem161-slide 3s ease-in-out infinite}.Problem161-out{animation:Problem161-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem161-goal">Exactly one insert, delete or replace apart?</div>
      <div className="Problem161-row"><span className="Problem161-box">s = abc, t = abd</span><span className="Problem161-arrow Problem161-go">→</span><span className="Problem161-box Problem161-out">true</span></div>
      <div className="Problem161-cap"><span style={{ animationDelay: '0s' }}>Skip the equal prefix</span><span style={{ animationDelay: '3s' }}>Compare the rest</span><span style={{ animationDelay: '6s' }}>Allow one insert, delete or replace</span></div>
    </div>
  );
}
