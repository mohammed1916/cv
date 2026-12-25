export default function OverviewVisual() {
  return (
    <div className="Problem137-wrap" role="img" aria-label="Find the value that appears once; others appear three times">
      <style>{`
.Problem137-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem137-goal{font-weight:600;text-align:center;max-width:520px}
.Problem137-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem137-cell,.Problem137-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem137-box{min-width:90px}
.Problem137-arrow{color:var(--text-dim)}
.Problem137-grid{display:flex;flex-direction:column;gap:4px}
.Problem137-gr{display:flex;gap:4px;justify-content:center}
.Problem137-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem137-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem137-th{color:var(--text-dim);font-weight:600}
.Problem137-td{min-width:70px;text-align:center;font-family:monospace}
.Problem137-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem137-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem137-cap 9s infinite}
@keyframes Problem137-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem137-wrap *{animation:none !important}.Problem137-cap span:first-child{opacity:1}}
@keyframes Problem137-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem137-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem137-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem137-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem137-goal">Find the value that appears once; others appear three times</div>
      <div className="Problem137-row"><span key="0" className="Problem137-cell" style={{ animation: 'Problem137-h0 6s linear infinite' }}>5</span><span key="1" className="Problem137-cell" style={{ animation: 'Problem137-h1 6s linear infinite' }}>8</span><span key="2" className="Problem137-cell" style={{ animation: 'Problem137-h2 6s linear infinite' }}>5</span><span key="3" className="Problem137-cell" style={{ animation: 'Problem137-h3 6s linear infinite' }}>5</span></div>
      <div className="Problem137-cap"><span style={{ animationDelay: '0s' }}>Count each bit position mod 3</span><span style={{ animationDelay: '3s' }}>Leftover bits form the answer</span><span style={{ animationDelay: '6s' }}>Read the value from those bits</span></div>
    </div>
  );
}
