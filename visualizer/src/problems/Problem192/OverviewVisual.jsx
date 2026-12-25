export default function OverviewVisual() {
  return (
    <div className="Problem192-wrap" role="img" aria-label="Word frequency from a text, highest count first">
      <style>{`
.Problem192-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem192-goal{font-weight:600;text-align:center;max-width:520px}
.Problem192-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem192-cell,.Problem192-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem192-box{min-width:90px}
.Problem192-arrow{color:var(--text-dim)}
.Problem192-grid{display:flex;flex-direction:column;gap:4px}
.Problem192-gr{display:flex;gap:4px;justify-content:center}
.Problem192-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem192-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem192-th{color:var(--text-dim);font-weight:600}
.Problem192-td{min-width:70px;text-align:center;font-family:monospace}
.Problem192-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem192-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem192-cap 9s infinite}
@keyframes Problem192-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem192-wrap *{animation:none !important}.Problem192-cap span:first-child{opacity:1}}
@keyframes Problem192-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem192-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem192-go{display:inline-block;animation:Problem192-slide 3s ease-in-out infinite}.Problem192-out{animation:Problem192-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem192-goal">Word frequency from a text, highest count first</div>
      <div className="Problem192-row"><span className="Problem192-box">words in a text</span><span className="Problem192-arrow Problem192-go">→</span><span className="Problem192-box Problem192-out">count word lines</span></div>
      <div className="Problem192-cap"><span style={{ animationDelay: '0s' }}>Split words onto separate lines</span><span style={{ animationDelay: '3s' }}>Sort, then count duplicates</span><span style={{ animationDelay: '6s' }}>Sort by count, highest first</span></div>
    </div>
  );
}
