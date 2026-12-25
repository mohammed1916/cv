export default function OverviewVisual() {
  return (
    <div className="Problem166-wrap" role="img" aria-label="Fraction to decimal, wrapping repeats">
      <style>{`
.Problem166-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem166-goal{font-weight:600;text-align:center;max-width:520px}
.Problem166-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem166-cell,.Problem166-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem166-box{min-width:90px}
.Problem166-arrow{color:var(--text-dim)}
.Problem166-grid{display:flex;flex-direction:column;gap:4px}
.Problem166-gr{display:flex;gap:4px;justify-content:center}
.Problem166-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem166-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem166-th{color:var(--text-dim);font-weight:600}
.Problem166-td{min-width:70px;text-align:center;font-family:monospace}
.Problem166-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem166-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem166-cap 9s infinite}
@keyframes Problem166-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem166-wrap *{animation:none !important}.Problem166-cap span:first-child{opacity:1}}
@keyframes Problem166-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem166-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem166-go{display:inline-block;animation:Problem166-slide 3s ease-in-out infinite}.Problem166-out{animation:Problem166-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem166-goal">Fraction to decimal, wrapping repeats</div>
      <div className="Problem166-row"><span className="Problem166-box">1 / 6</span><span className="Problem166-arrow Problem166-go">→</span><span className="Problem166-box Problem166-out">0.1(6)</span></div>
      <div className="Problem166-cap"><span style={{ animationDelay: '0s' }}>Long division with remainders</span><span style={{ animationDelay: '3s' }}>Remember where each remainder appeared</span><span style={{ animationDelay: '6s' }}>Wrap the repeat in brackets</span></div>
    </div>
  );
}
