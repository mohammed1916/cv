export default function OverviewVisual() {
  return (
    <div className="Problem139-wrap" role="img" aria-label="Can the string split into dictionary words?">
      <style>{`
.Problem139-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem139-goal{font-weight:600;text-align:center;max-width:520px}
.Problem139-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem139-cell,.Problem139-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem139-box{min-width:90px}
.Problem139-arrow{color:var(--text-dim)}
.Problem139-grid{display:flex;flex-direction:column;gap:4px}
.Problem139-gr{display:flex;gap:4px;justify-content:center}
.Problem139-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem139-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem139-th{color:var(--text-dim);font-weight:600}
.Problem139-td{min-width:70px;text-align:center;font-family:monospace}
.Problem139-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem139-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem139-cap 9s infinite}
@keyframes Problem139-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem139-wrap *{animation:none !important}.Problem139-cap span:first-child{opacity:1}}
@keyframes Problem139-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem139-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem139-go{display:inline-block;animation:Problem139-slide 3s ease-in-out infinite}.Problem139-out{animation:Problem139-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem139-goal">Can the string split into dictionary words?</div>
      <div className="Problem139-row"><span className="Problem139-box">applepen | apple, pen</span><span className="Problem139-arrow Problem139-go">→</span><span className="Problem139-box Problem139-out">true</span></div>
      <div className="Problem139-cap"><span style={{ animationDelay: '0s' }}>Check each prefix against the dictionary</span><span style={{ animationDelay: '3s' }}>Recurse on the rest</span><span style={{ animationDelay: '6s' }}>Mark reachable cut points</span></div>
    </div>
  );
}
