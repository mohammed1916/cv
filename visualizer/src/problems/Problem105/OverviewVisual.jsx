export default function OverviewVisual() {
  return (
    <div className="Problem105-wrap" role="img" aria-label="Rebuild a tree from preorder and inorder">
      <style>{`
.Problem105-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem105-goal{font-weight:600;text-align:center;max-width:520px}
.Problem105-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem105-cell,.Problem105-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem105-box{min-width:90px}
.Problem105-arrow{color:var(--text-dim)}
.Problem105-grid{display:flex;flex-direction:column;gap:4px}
.Problem105-gr{display:flex;gap:4px;justify-content:center}
.Problem105-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem105-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem105-th{color:var(--text-dim);font-weight:600}
.Problem105-td{min-width:70px;text-align:center;font-family:monospace}
.Problem105-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem105-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem105-cap 9s infinite}
@keyframes Problem105-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem105-wrap *{animation:none !important}.Problem105-cap span:first-child{opacity:1}}
@keyframes Problem105-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem105-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem105-go{display:inline-block;animation:Problem105-slide 3s ease-in-out infinite}.Problem105-out{animation:Problem105-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem105-goal">Rebuild a tree from preorder and inorder</div>
      <div className="Problem105-row"><span className="Problem105-box">preorder + inorder</span><span className="Problem105-arrow Problem105-go">→</span><span className="Problem105-box Problem105-out">tree</span></div>
      <div className="Problem105-cap"><span style={{ animationDelay: '0s' }}>The first preorder value is the root</span><span style={{ animationDelay: '3s' }}>Split inorder around the root</span><span style={{ animationDelay: '6s' }}>Recurse on each side</span></div>
    </div>
  );
}
