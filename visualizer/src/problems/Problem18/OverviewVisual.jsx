export default function OverviewVisual() {
  return (
    <div className="Problem18-wrap" role="img" aria-label="Distinct quadruplets that reach the target">
      <style>{`
.Problem18-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem18-goal{font-weight:600;text-align:center;max-width:520px}
.Problem18-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem18-cell,.Problem18-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem18-box{min-width:90px}
.Problem18-arrow{color:var(--text-dim)}
.Problem18-grid{display:flex;flex-direction:column;gap:4px}
.Problem18-gr{display:flex;gap:4px;justify-content:center}
.Problem18-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem18-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem18-th{color:var(--text-dim);font-weight:600}
.Problem18-td{min-width:70px;text-align:center;font-family:monospace}
.Problem18-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem18-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem18-cap 9s infinite}
@keyframes Problem18-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem18-wrap *{animation:none !important}.Problem18-cap span:first-child{opacity:1}}
@keyframes Problem18-h0{0%,0.00%{background:var(--surface2)}6.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}13.33%,100%{background:var(--surface2)}}
@keyframes Problem18-h1{0%,16.67%{background:var(--surface2)}23.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}30.00%,100%{background:var(--surface2)}}
@keyframes Problem18-h2{0%,33.33%{background:var(--surface2)}40.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}46.67%,100%{background:var(--surface2)}}
@keyframes Problem18-h3{0%,50.00%{background:var(--surface2)}56.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}63.33%,100%{background:var(--surface2)}}
@keyframes Problem18-h4{0%,66.67%{background:var(--surface2)}73.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}80.00%,100%{background:var(--surface2)}}
@keyframes Problem18-h5{0%,83.33%{background:var(--surface2)}90.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.67%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem18-goal">Distinct quadruplets that reach the target</div>
      <div className="Problem18-row"><span key="0" className="Problem18-cell" style={{ animation: 'Problem18-h0 6s linear infinite' }}>2</span><span key="1" className="Problem18-cell" style={{ animation: 'Problem18-h1 6s linear infinite' }}>2</span><span key="2" className="Problem18-cell" style={{ animation: 'Problem18-h2 6s linear infinite' }}>-1</span><span key="3" className="Problem18-cell" style={{ animation: 'Problem18-h3 6s linear infinite' }}>5</span><span key="4" className="Problem18-cell" style={{ animation: 'Problem18-h4 6s linear infinite' }}>0</span><span key="5" className="Problem18-cell" style={{ animation: 'Problem18-h5 6s linear infinite' }}>3</span></div>
      <div className="Problem18-cap"><span style={{ animationDelay: '0s' }}>Sort, then fix two values</span><span style={{ animationDelay: '3s' }}>Two pointers on the remaining values</span><span style={{ animationDelay: '6s' }}>Skip repeats at each level</span></div>
    </div>
  );
}
