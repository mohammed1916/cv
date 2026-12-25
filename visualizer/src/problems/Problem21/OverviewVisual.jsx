export default function OverviewVisual() {
  return (
    <div className="Problem21-wrap" role="img" aria-label="Splice two sorted lists into one sorted list">
      <style>{`
.Problem21-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem21-goal{font-weight:600;text-align:center;max-width:520px}
.Problem21-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem21-cell,.Problem21-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem21-box{min-width:90px}
.Problem21-arrow{color:var(--text-dim)}
.Problem21-grid{display:flex;flex-direction:column;gap:4px}
.Problem21-gr{display:flex;gap:4px;justify-content:center}
.Problem21-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem21-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem21-th{color:var(--text-dim);font-weight:600}
.Problem21-td{min-width:70px;text-align:center;font-family:monospace}
.Problem21-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem21-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem21-cap 9s infinite}
@keyframes Problem21-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem21-wrap *{animation:none !important}.Problem21-cap span:first-child{opacity:1}}
@keyframes Problem21-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem21-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem21-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem21-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem21-goal">Splice two sorted lists into one sorted list</div>
      <div className="Problem21-row"><span key="0" className="Problem21-cell" style={{ animation: 'Problem21-h0 6s linear infinite' }}>2</span><span className="Problem21-arrow">→</span><span key="1" className="Problem21-cell" style={{ animation: 'Problem21-h1 6s linear infinite' }}>3</span><span className="Problem21-arrow">→</span><span key="2" className="Problem21-cell" style={{ animation: 'Problem21-h2 6s linear infinite' }}>5</span><span className="Problem21-arrow">→</span><span key="3" className="Problem21-cell" style={{ animation: 'Problem21-h3 6s linear infinite' }}>8</span></div>
      <div className="Problem21-cap"><span style={{ animationDelay: '0s' }}>Compare the two heads</span><span style={{ animationDelay: '3s' }}>Take the smaller node</span><span style={{ animationDelay: '6s' }}>Attach the rest when one list ends</span></div>
    </div>
  );
}
