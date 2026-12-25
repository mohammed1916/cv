export default function OverviewVisual() {
  return (
    <div className="Problem97-wrap" role="img" aria-label="Interleave two strings into a third, keeping order">
      <style>{`
.Problem97-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem97-goal{font-weight:600;text-align:center;max-width:520px}
.Problem97-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem97-cell,.Problem97-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem97-box{min-width:90px}
.Problem97-arrow{color:var(--text-dim)}
.Problem97-grid{display:flex;flex-direction:column;gap:4px}
.Problem97-gr{display:flex;gap:4px;justify-content:center}
.Problem97-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem97-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem97-th{color:var(--text-dim);font-weight:600}
.Problem97-td{min-width:70px;text-align:center;font-family:monospace}
.Problem97-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem97-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem97-cap 9s infinite}
@keyframes Problem97-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem97-wrap *{animation:none !important}.Problem97-cap span:first-child{opacity:1}}
@keyframes Problem97-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem97-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem97-go{display:inline-block;animation:Problem97-slide 3s ease-in-out infinite}.Problem97-out{animation:Problem97-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem97-goal">Interleave two strings into a third, keeping order</div>
      <div className="Problem97-row"><span className="Problem97-box">aabcc / dbbca / aadbbcbcac</span><span className="Problem97-arrow Problem97-go">→</span><span className="Problem97-box Problem97-out">true</span></div>
      <div className="Problem97-cap"><span style={{ animationDelay: '0s' }}>Match s3 letters to the next in s1 or s2</span><span style={{ animationDelay: '3s' }}>Track which prefixes still work</span><span style={{ animationDelay: '6s' }}>Fill the table cell by cell</span></div>
    </div>
  );
}
