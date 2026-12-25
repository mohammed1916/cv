export default function OverviewVisual() {
  return (
    <div className="Problem67-wrap" role="img" aria-label="Add two binary strings">
      <style>{`
.Problem67-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem67-goal{font-weight:600;text-align:center;max-width:520px}
.Problem67-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem67-cell,.Problem67-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem67-box{min-width:90px}
.Problem67-arrow{color:var(--text-dim)}
.Problem67-grid{display:flex;flex-direction:column;gap:4px}
.Problem67-gr{display:flex;gap:4px;justify-content:center}
.Problem67-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem67-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem67-th{color:var(--text-dim);font-weight:600}
.Problem67-td{min-width:70px;text-align:center;font-family:monospace}
.Problem67-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem67-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem67-cap 9s infinite}
@keyframes Problem67-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem67-wrap *{animation:none !important}.Problem67-cap span:first-child{opacity:1}}
@keyframes Problem67-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem67-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem67-go{display:inline-block;animation:Problem67-slide 3s ease-in-out infinite}.Problem67-out{animation:Problem67-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem67-goal">Add two binary strings</div>
      <div className="Problem67-row"><span className="Problem67-box">1101 + 101</span><span className="Problem67-arrow Problem67-go">→</span><span className="Problem67-box Problem67-out">10010</span></div>
      <div className="Problem67-cap"><span style={{ animationDelay: '0s' }}>Add bits from the right</span><span style={{ animationDelay: '3s' }}>Carry when two bits plus carry reach 2</span><span style={{ animationDelay: '6s' }}>Read the sum right to left</span></div>
    </div>
  );
}
