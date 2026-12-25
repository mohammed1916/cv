export default function OverviewVisual() {
  return (
    <div className="Problem26-wrap" role="img" aria-label="Keep one copy of each value, in place">
      <style>{`
.Problem26-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem26-goal{font-weight:600;text-align:center;max-width:520px}
.Problem26-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem26-cell,.Problem26-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem26-box{min-width:90px}
.Problem26-arrow{color:var(--text-dim)}
.Problem26-grid{display:flex;flex-direction:column;gap:4px}
.Problem26-gr{display:flex;gap:4px;justify-content:center}
.Problem26-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem26-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem26-th{color:var(--text-dim);font-weight:600}
.Problem26-td{min-width:70px;text-align:center;font-family:monospace}
.Problem26-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem26-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem26-cap 9s infinite}
@keyframes Problem26-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem26-wrap *{animation:none !important}.Problem26-cap span:first-child{opacity:1}}
@keyframes Problem26-h0{0%,0.00%{background:var(--surface2)}6.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}13.33%,100%{background:var(--surface2)}}
@keyframes Problem26-h1{0%,16.67%{background:var(--surface2)}23.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}30.00%,100%{background:var(--surface2)}}
@keyframes Problem26-h2{0%,33.33%{background:var(--surface2)}40.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}46.67%,100%{background:var(--surface2)}}
@keyframes Problem26-h3{0%,50.00%{background:var(--surface2)}56.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}63.33%,100%{background:var(--surface2)}}
@keyframes Problem26-h4{0%,66.67%{background:var(--surface2)}73.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}80.00%,100%{background:var(--surface2)}}
@keyframes Problem26-h5{0%,83.33%{background:var(--surface2)}90.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.67%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem26-goal">Keep one copy of each value, in place</div>
      <div className="Problem26-row"><span key="0" className="Problem26-cell" style={{ animation: 'Problem26-h0 6s linear infinite' }}>0</span><span key="1" className="Problem26-cell" style={{ animation: 'Problem26-h1 6s linear infinite' }}>0</span><span key="2" className="Problem26-cell" style={{ animation: 'Problem26-h2 6s linear infinite' }}>3</span><span key="3" className="Problem26-cell" style={{ animation: 'Problem26-h3 6s linear infinite' }}>5</span><span key="4" className="Problem26-cell" style={{ animation: 'Problem26-h4 6s linear infinite' }}>5</span><span key="5" className="Problem26-cell" style={{ animation: 'Problem26-h5 6s linear infinite' }}>8</span></div>
      <div className="Problem26-cap"><span style={{ animationDelay: '0s' }}>Compare with the last kept value</span><span style={{ animationDelay: '3s' }}>Copy a new value forward</span><span style={{ animationDelay: '6s' }}>Count the kept values</span></div>
    </div>
  );
}
