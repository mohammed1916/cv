export default function OverviewVisual() {
  return (
    <div className="Problem212-wrap" role="img" aria-label="Find words on a letter grid, no cell reused">
      <style>{`
.Problem212-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem212-goal{font-weight:600;text-align:center;max-width:520px}
.Problem212-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem212-cell,.Problem212-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem212-box{min-width:90px}
.Problem212-arrow{color:var(--text-dim)}
.Problem212-grid{display:flex;flex-direction:column;gap:4px}
.Problem212-gr{display:flex;gap:4px;justify-content:center}
.Problem212-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem212-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem212-th{color:var(--text-dim);font-weight:600}
.Problem212-td{min-width:70px;text-align:center;font-family:monospace}
.Problem212-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem212-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem212-cap 9s infinite}
@keyframes Problem212-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem212-wrap *{animation:none !important}.Problem212-cap span:first-child{opacity:1}}
@keyframes Problem212-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem212-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem212-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem212-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem212-goal">Find words on a letter grid, no cell reused</div>
      <div className="Problem212-grid"><div key="0" className="Problem212-gr"><span key="0" className="Problem212-cell" style={{ animation: 'Problem212-h0 6s linear infinite' }}>o</span><span key="1" className="Problem212-cell" style={{ animation: 'Problem212-h1 6s linear infinite' }}>a</span></div><div key="1" className="Problem212-gr"><span key="2" className="Problem212-cell" style={{ animation: 'Problem212-h2 6s linear infinite' }}>e</span><span key="3" className="Problem212-cell" style={{ animation: 'Problem212-h3 6s linear infinite' }}>t</span></div></div>
      <div className="Problem212-cap"><span style={{ animationDelay: '0s' }}>Start from each letter</span><span style={{ animationDelay: '3s' }}>Walk to adjacent cells</span><span style={{ animationDelay: '6s' }}>Mark cells used on the path</span></div>
    </div>
  );
}
