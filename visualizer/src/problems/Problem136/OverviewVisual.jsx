export default function OverviewVisual() {
  return (
    <div className="Problem136-wrap" role="img" aria-label="Find the value that appears once while others pair up">
      <style>{`
.Problem136-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem136-goal{font-weight:600;text-align:center;max-width:520px}
.Problem136-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem136-cell,.Problem136-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem136-box{min-width:90px}
.Problem136-arrow{color:var(--text-dim)}
.Problem136-grid{display:flex;flex-direction:column;gap:4px}
.Problem136-gr{display:flex;gap:4px;justify-content:center}
.Problem136-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem136-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem136-th{color:var(--text-dim);font-weight:600}
.Problem136-td{min-width:70px;text-align:center;font-family:monospace}
.Problem136-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem136-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem136-cap 9s infinite}
@keyframes Problem136-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem136-wrap *{animation:none !important}.Problem136-cap span:first-child{opacity:1}}
@keyframes Problem136-h0{0%,0.00%{background:var(--surface2)}5.71%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}11.43%,100%{background:var(--surface2)}}
@keyframes Problem136-h1{0%,14.29%{background:var(--surface2)}20.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}25.71%,100%{background:var(--surface2)}}
@keyframes Problem136-h2{0%,28.57%{background:var(--surface2)}34.29%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}40.00%,100%{background:var(--surface2)}}
@keyframes Problem136-h3{0%,42.86%{background:var(--surface2)}48.57%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}54.29%,100%{background:var(--surface2)}}
@keyframes Problem136-h4{0%,57.14%{background:var(--surface2)}62.86%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}68.57%,100%{background:var(--surface2)}}
@keyframes Problem136-h5{0%,71.43%{background:var(--surface2)}77.14%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}82.86%,100%{background:var(--surface2)}}
@keyframes Problem136-h6{0%,85.71%{background:var(--surface2)}91.43%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}97.14%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem136-goal">Find the value that appears once while others pair up</div>
      <div className="Problem136-row"><span key="0" className="Problem136-cell" style={{ animation: 'Problem136-h0 6s linear infinite' }}>7</span><span key="1" className="Problem136-cell" style={{ animation: 'Problem136-h1 6s linear infinite' }}>3</span><span key="2" className="Problem136-cell" style={{ animation: 'Problem136-h2 6s linear infinite' }}>5</span><span key="3" className="Problem136-cell" style={{ animation: 'Problem136-h3 6s linear infinite' }}>3</span><span key="4" className="Problem136-cell" style={{ animation: 'Problem136-h4 6s linear infinite' }}>9</span><span key="5" className="Problem136-cell" style={{ animation: 'Problem136-h5 6s linear infinite' }}>7</span><span key="6" className="Problem136-cell" style={{ animation: 'Problem136-h6 6s linear infinite' }}>5</span></div>
      <div className="Problem136-cap"><span style={{ animationDelay: '0s' }}>XOR all values together</span><span style={{ animationDelay: '3s' }}>Equal pairs cancel to zero</span><span style={{ animationDelay: '6s' }}>The left value is the answer</span></div>
    </div>
  );
}
