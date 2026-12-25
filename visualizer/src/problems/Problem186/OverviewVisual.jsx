export default function OverviewVisual() {
  return (
    <div className="Problem186-wrap" role="img" aria-label="Reverse word order in a character array, in place">
      <style>{`
.Problem186-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem186-goal{font-weight:600;text-align:center;max-width:520px}
.Problem186-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem186-cell,.Problem186-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem186-box{min-width:90px}
.Problem186-arrow{color:var(--text-dim)}
.Problem186-grid{display:flex;flex-direction:column;gap:4px}
.Problem186-gr{display:flex;gap:4px;justify-content:center}
.Problem186-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem186-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem186-th{color:var(--text-dim);font-weight:600}
.Problem186-td{min-width:70px;text-align:center;font-family:monospace}
.Problem186-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem186-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem186-cap 9s infinite}
@keyframes Problem186-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem186-wrap *{animation:none !important}.Problem186-cap span:first-child{opacity:1}}
@keyframes Problem186-h0{0%,0.00%{background:var(--surface2)}5.71%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}11.43%,100%{background:var(--surface2)}}
@keyframes Problem186-h1{0%,14.29%{background:var(--surface2)}20.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}25.71%,100%{background:var(--surface2)}}
@keyframes Problem186-h2{0%,28.57%{background:var(--surface2)}34.29%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}40.00%,100%{background:var(--surface2)}}
@keyframes Problem186-h3{0%,42.86%{background:var(--surface2)}48.57%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}54.29%,100%{background:var(--surface2)}}
@keyframes Problem186-h4{0%,57.14%{background:var(--surface2)}62.86%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}68.57%,100%{background:var(--surface2)}}
@keyframes Problem186-h5{0%,71.43%{background:var(--surface2)}77.14%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}82.86%,100%{background:var(--surface2)}}
@keyframes Problem186-h6{0%,85.71%{background:var(--surface2)}91.43%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}97.14%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem186-goal">Reverse word order in a character array, in place</div>
      <div className="Problem186-row"><span key="0" className="Problem186-cell" style={{ animation: 'Problem186-h0 6s linear infinite' }}>t</span><span key="1" className="Problem186-cell" style={{ animation: 'Problem186-h1 6s linear infinite' }}>h</span><span key="2" className="Problem186-cell" style={{ animation: 'Problem186-h2 6s linear infinite' }}>e</span><span key="3" className="Problem186-cell" style={{ animation: 'Problem186-h3 6s linear infinite' }}> </span><span key="4" className="Problem186-cell" style={{ animation: 'Problem186-h4 6s linear infinite' }}>s</span><span key="5" className="Problem186-cell" style={{ animation: 'Problem186-h5 6s linear infinite' }}>k</span><span key="6" className="Problem186-cell" style={{ animation: 'Problem186-h6 6s linear infinite' }}>y</span></div>
      <div className="Problem186-cap"><span style={{ animationDelay: '0s' }}>Reverse the whole array</span><span style={{ animationDelay: '3s' }}>Reverse each word back</span><span style={{ animationDelay: '6s' }}>Words now run in reverse order</span></div>
    </div>
  );
}
