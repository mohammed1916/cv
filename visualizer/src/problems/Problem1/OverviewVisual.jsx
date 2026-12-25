export default function OverviewVisual() {
  return (
    <div className="Problem1-wrap" role="img" aria-label="Find two positions whose values sum to the target">
      <style>{`
.Problem1-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem1-goal{font-weight:600;text-align:center;max-width:520px}
.Problem1-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem1-cell,.Problem1-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem1-box{min-width:90px}
.Problem1-arrow{color:var(--text-dim)}
.Problem1-grid{display:flex;flex-direction:column;gap:4px}
.Problem1-gr{display:flex;gap:4px;justify-content:center}
.Problem1-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem1-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem1-th{color:var(--text-dim);font-weight:600}
.Problem1-td{min-width:70px;text-align:center;font-family:monospace}
.Problem1-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem1-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem1-cap 9s infinite}
@keyframes Problem1-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem1-wrap *{animation:none !important}.Problem1-cap span:first-child{opacity:1}}
@keyframes Problem1-h0{0%,0.00%{background:var(--surface2)}8.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}16.00%,100%{background:var(--surface2)}}
@keyframes Problem1-h1{0%,20.00%{background:var(--surface2)}28.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}36.00%,100%{background:var(--surface2)}}
@keyframes Problem1-h2{0%,40.00%{background:var(--surface2)}48.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}56.00%,100%{background:var(--surface2)}}
@keyframes Problem1-h3{0%,60.00%{background:var(--surface2)}68.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}76.00%,100%{background:var(--surface2)}}
@keyframes Problem1-h4{0%,80.00%{background:var(--surface2)}88.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem1-goal">Find two positions whose values sum to the target</div>
      <div className="Problem1-row"><span key="0" className="Problem1-cell" style={{ animation: 'Problem1-h0 6s linear infinite' }}>3</span><span key="1" className="Problem1-cell" style={{ animation: 'Problem1-h1 6s linear infinite' }}>8</span><span key="2" className="Problem1-cell" style={{ animation: 'Problem1-h2 6s linear infinite' }}>5</span><span key="3" className="Problem1-cell" style={{ animation: 'Problem1-h3 6s linear infinite' }}>12</span><span key="4" className="Problem1-cell" style={{ animation: 'Problem1-h4 6s linear infinite' }}>7</span></div>
      <div className="Problem1-cap"><span style={{ animationDelay: '0s' }}>Walk left to right</span><span style={{ animationDelay: '3s' }}>Look up target minus the current value</span><span style={{ animationDelay: '6s' }}>Store each value with its index</span></div>
    </div>
  );
}
