export default function OverviewVisual() {
  return (
    <div className="Problem193-wrap" role="img" aria-label="Print only lines that match a phone pattern">
      <style>{`
.Problem193-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem193-goal{font-weight:600;text-align:center;max-width:520px}
.Problem193-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem193-cell,.Problem193-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem193-box{min-width:90px}
.Problem193-arrow{color:var(--text-dim)}
.Problem193-grid{display:flex;flex-direction:column;gap:4px}
.Problem193-gr{display:flex;gap:4px;justify-content:center}
.Problem193-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem193-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem193-th{color:var(--text-dim);font-weight:600}
.Problem193-td{min-width:70px;text-align:center;font-family:monospace}
.Problem193-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem193-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem193-cap 9s infinite}
@keyframes Problem193-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem193-wrap *{animation:none !important}.Problem193-cap span:first-child{opacity:1}}
@keyframes Problem193-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem193-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem193-go{display:inline-block;animation:Problem193-slide 3s ease-in-out infinite}.Problem193-out{animation:Problem193-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem193-goal">Print only lines that match a phone pattern</div>
      <div className="Problem193-row"><span className="Problem193-box">file lines</span><span className="Problem193-arrow Problem193-go">→</span><span className="Problem193-box Problem193-out">matching lines</span></div>
      <div className="Problem193-cap"><span style={{ animationDelay: '0s' }}>Test each line against the pattern</span><span style={{ animationDelay: '3s' }}>Keep matches in file order</span><span style={{ animationDelay: '6s' }}>Print only those lines</span></div>
    </div>
  );
}
