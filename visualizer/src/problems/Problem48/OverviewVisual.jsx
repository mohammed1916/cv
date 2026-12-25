export default function OverviewVisual() {
  return (
    <div className="Problem48-wrap" role="img" aria-label="Rotate a square matrix clockwise in place">
      <style>{`
.Problem48-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem48-goal{font-weight:600;text-align:center;max-width:520px}
.Problem48-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem48-cell,.Problem48-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem48-box{min-width:90px}
.Problem48-arrow{color:var(--text-dim)}
.Problem48-grid{display:flex;flex-direction:column;gap:4px}
.Problem48-gr{display:flex;gap:4px;justify-content:center}
.Problem48-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem48-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem48-th{color:var(--text-dim);font-weight:600}
.Problem48-td{min-width:70px;text-align:center;font-family:monospace}
.Problem48-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem48-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem48-cap 9s infinite}
@keyframes Problem48-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem48-wrap *{animation:none !important}.Problem48-cap span:first-child{opacity:1}}
@keyframes Problem48-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem48-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem48-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem48-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem48-goal">Rotate a square matrix clockwise in place</div>
      <div className="Problem48-grid"><div key="0" className="Problem48-gr"><span key="0" className="Problem48-cell" style={{ animation: 'Problem48-h0 6s linear infinite' }}>a</span><span key="1" className="Problem48-cell" style={{ animation: 'Problem48-h1 6s linear infinite' }}>b</span></div><div key="1" className="Problem48-gr"><span key="2" className="Problem48-cell" style={{ animation: 'Problem48-h2 6s linear infinite' }}>c</span><span key="3" className="Problem48-cell" style={{ animation: 'Problem48-h3 6s linear infinite' }}>d</span></div></div>
      <div className="Problem48-cap"><span style={{ animationDelay: '0s' }}>Swap across the main diagonal</span><span style={{ animationDelay: '3s' }}>Reverse each row</span><span style={{ animationDelay: '6s' }}>Result is rotated clockwise</span></div>
    </div>
  );
}
