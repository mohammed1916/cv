export default function OverviewVisual() {
  return (
    <div className="Problem106-wrap" role="img" aria-label="Rebuild a tree from inorder and postorder">
      <style>{`
.Problem106-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem106-goal{font-weight:600;text-align:center;max-width:520px}
.Problem106-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem106-cell,.Problem106-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem106-box{min-width:90px}
.Problem106-arrow{color:var(--text-dim)}
.Problem106-grid{display:flex;flex-direction:column;gap:4px}
.Problem106-gr{display:flex;gap:4px;justify-content:center}
.Problem106-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem106-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem106-th{color:var(--text-dim);font-weight:600}
.Problem106-td{min-width:70px;text-align:center;font-family:monospace}
.Problem106-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem106-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem106-cap 9s infinite}
@keyframes Problem106-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem106-wrap *{animation:none !important}.Problem106-cap span:first-child{opacity:1}}
@keyframes Problem106-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem106-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem106-go{display:inline-block;animation:Problem106-slide 3s ease-in-out infinite}.Problem106-out{animation:Problem106-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem106-goal">Rebuild a tree from inorder and postorder</div>
      <div className="Problem106-row"><span className="Problem106-box">inorder + postorder</span><span className="Problem106-arrow Problem106-go">→</span><span className="Problem106-box Problem106-out">tree</span></div>
      <div className="Problem106-cap"><span style={{ animationDelay: '0s' }}>The last postorder value is the root</span><span style={{ animationDelay: '3s' }}>Split inorder at the root</span><span style={{ animationDelay: '6s' }}>Recurse, building right side first</span></div>
    </div>
  );
}
