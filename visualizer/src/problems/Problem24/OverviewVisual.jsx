export default function OverviewVisual() {
  return (
    <div className="Problem24-wrap" role="img" aria-label="Swap each adjacent pair by relinking nodes">
      <style>{`
.Problem24-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem24-goal{font-weight:600;text-align:center;max-width:520px}
.Problem24-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem24-cell,.Problem24-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem24-box{min-width:90px}
.Problem24-arrow{color:var(--text-dim)}
.Problem24-grid{display:flex;flex-direction:column;gap:4px}
.Problem24-gr{display:flex;gap:4px;justify-content:center}
.Problem24-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem24-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem24-th{color:var(--text-dim);font-weight:600}
.Problem24-td{min-width:70px;text-align:center;font-family:monospace}
.Problem24-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem24-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem24-cap 9s infinite}
@keyframes Problem24-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem24-wrap *{animation:none !important}.Problem24-cap span:first-child{opacity:1}}
@keyframes Problem24-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem24-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem24-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem24-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem24-goal">Swap each adjacent pair by relinking nodes</div>
      <div className="Problem24-row"><span key="0" className="Problem24-cell" style={{ animation: 'Problem24-h0 6s linear infinite' }}>a</span><span className="Problem24-arrow">→</span><span key="1" className="Problem24-cell" style={{ animation: 'Problem24-h1 6s linear infinite' }}>b</span><span className="Problem24-arrow">→</span><span key="2" className="Problem24-cell" style={{ animation: 'Problem24-h2 6s linear infinite' }}>c</span><span className="Problem24-arrow">→</span><span key="3" className="Problem24-cell" style={{ animation: 'Problem24-h3 6s linear infinite' }}>d</span></div>
      <div className="Problem24-cap"><span style={{ animationDelay: '0s' }}>Pick two adjacent nodes</span><span style={{ animationDelay: '3s' }}>Relink so the second comes first</span><span style={{ animationDelay: '6s' }}>Move on to the next pair</span></div>
    </div>
  );
}
