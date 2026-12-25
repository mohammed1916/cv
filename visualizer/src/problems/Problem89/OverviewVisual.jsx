export default function OverviewVisual() {
  return (
    <div className="Problem89-wrap" role="img" aria-label="Gray code: neighbours differ in exactly one bit">
      <style>{`
.Problem89-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem89-goal{font-weight:600;text-align:center;max-width:520px}
.Problem89-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem89-cell,.Problem89-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem89-box{min-width:90px}
.Problem89-arrow{color:var(--text-dim)}
.Problem89-grid{display:flex;flex-direction:column;gap:4px}
.Problem89-gr{display:flex;gap:4px;justify-content:center}
.Problem89-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem89-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem89-th{color:var(--text-dim);font-weight:600}
.Problem89-td{min-width:70px;text-align:center;font-family:monospace}
.Problem89-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem89-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem89-cap 9s infinite}
@keyframes Problem89-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem89-wrap *{animation:none !important}.Problem89-cap span:first-child{opacity:1}}
@keyframes Problem89-h0{0%,0.00%{background:var(--surface2)}5.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}10.00%,100%{background:var(--surface2)}}
@keyframes Problem89-h1{0%,12.50%{background:var(--surface2)}17.50%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}22.50%,100%{background:var(--surface2)}}
@keyframes Problem89-h2{0%,25.00%{background:var(--surface2)}30.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}35.00%,100%{background:var(--surface2)}}
@keyframes Problem89-h3{0%,37.50%{background:var(--surface2)}42.50%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}47.50%,100%{background:var(--surface2)}}
@keyframes Problem89-h4{0%,50.00%{background:var(--surface2)}55.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem89-h5{0%,62.50%{background:var(--surface2)}67.50%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}72.50%,100%{background:var(--surface2)}}
@keyframes Problem89-h6{0%,75.00%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}85.00%,100%{background:var(--surface2)}}
@keyframes Problem89-h7{0%,87.50%{background:var(--surface2)}92.50%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}97.50%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem89-goal">Gray code: neighbours differ in exactly one bit</div>
      <div className="Problem89-row"><span key="0" className="Problem89-cell" style={{ animation: 'Problem89-h0 6s linear infinite' }}>000</span><span key="1" className="Problem89-cell" style={{ animation: 'Problem89-h1 6s linear infinite' }}>001</span><span key="2" className="Problem89-cell" style={{ animation: 'Problem89-h2 6s linear infinite' }}>011</span><span key="3" className="Problem89-cell" style={{ animation: 'Problem89-h3 6s linear infinite' }}>010</span><span key="4" className="Problem89-cell" style={{ animation: 'Problem89-h4 6s linear infinite' }}>110</span><span key="5" className="Problem89-cell" style={{ animation: 'Problem89-h5 6s linear infinite' }}>111</span><span key="6" className="Problem89-cell" style={{ animation: 'Problem89-h6 6s linear infinite' }}>101</span><span key="7" className="Problem89-cell" style={{ animation: 'Problem89-h7 6s linear infinite' }}>100</span></div>
      <div className="Problem89-cap"><span style={{ animationDelay: '0s' }}>Start at all zeros</span><span style={{ animationDelay: '3s' }}>Reflect the list and prefix a 1</span><span style={{ animationDelay: '6s' }}>Each step flips one bit</span></div>
    </div>
  );
}
