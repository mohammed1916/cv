export default function OverviewVisual() {
  return (
    <div className="Problem141-wrap" role="img" aria-label="Does the list loop back on itself?">
      <style>{`
.Problem141-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem141-goal{font-weight:600;text-align:center;max-width:520px}
.Problem141-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem141-cell,.Problem141-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem141-box{min-width:90px}
.Problem141-arrow{color:var(--text-dim)}
.Problem141-grid{display:flex;flex-direction:column;gap:4px}
.Problem141-gr{display:flex;gap:4px;justify-content:center}
.Problem141-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem141-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem141-th{color:var(--text-dim);font-weight:600}
.Problem141-td{min-width:70px;text-align:center;font-family:monospace}
.Problem141-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem141-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem141-cap 9s infinite}
@keyframes Problem141-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem141-wrap *{animation:none !important}.Problem141-cap span:first-child{opacity:1}}
@keyframes Problem141-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem141-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem141-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem141-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem141-goal">Does the list loop back on itself?</div>
      <div className="Problem141-row"><span key="0" className="Problem141-cell" style={{ animation: 'Problem141-h0 6s linear infinite' }}>3</span><span className="Problem141-arrow">→</span><span key="1" className="Problem141-cell" style={{ animation: 'Problem141-h1 6s linear infinite' }}>2</span><span className="Problem141-arrow">→</span><span key="2" className="Problem141-cell" style={{ animation: 'Problem141-h2 6s linear infinite' }}>0</span><span className="Problem141-arrow">→</span><span key="3" className="Problem141-cell" style={{ animation: 'Problem141-h3 6s linear infinite' }}>-4</span></div>
      <div className="Problem141-cap"><span style={{ animationDelay: '0s' }}>Move slow one step</span><span style={{ animationDelay: '3s' }}>Move fast two steps</span><span style={{ animationDelay: '6s' }}>If they meet, there is a loop</span></div>
    </div>
  );
}
