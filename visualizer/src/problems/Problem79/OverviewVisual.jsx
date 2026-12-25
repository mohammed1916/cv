export default function OverviewVisual() {
  return (
    <div className="Problem79-wrap" role="img" aria-label="Trace a word through adjacent cells, no reuse">
      <style>{`
.Problem79-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem79-goal{font-weight:600;text-align:center;max-width:520px}
.Problem79-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem79-cell,.Problem79-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem79-box{min-width:90px}
.Problem79-arrow{color:var(--text-dim)}
.Problem79-grid{display:flex;flex-direction:column;gap:4px}
.Problem79-gr{display:flex;gap:4px;justify-content:center}
.Problem79-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem79-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem79-th{color:var(--text-dim);font-weight:600}
.Problem79-td{min-width:70px;text-align:center;font-family:monospace}
.Problem79-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem79-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem79-cap 9s infinite}
@keyframes Problem79-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem79-wrap *{animation:none !important}.Problem79-cap span:first-child{opacity:1}}
@keyframes Problem79-h0{0%,0.00%{background:var(--surface2)}4.44%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}8.89%,100%{background:var(--surface2)}}
@keyframes Problem79-h1{0%,11.11%{background:var(--surface2)}15.56%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem79-h2{0%,22.22%{background:var(--surface2)}26.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}31.11%,100%{background:var(--surface2)}}
@keyframes Problem79-h3{0%,33.33%{background:var(--surface2)}37.78%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}42.22%,100%{background:var(--surface2)}}
@keyframes Problem79-h4{0%,44.44%{background:var(--surface2)}48.89%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}53.33%,100%{background:var(--surface2)}}
@keyframes Problem79-h5{0%,55.56%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}64.44%,100%{background:var(--surface2)}}
@keyframes Problem79-h6{0%,66.67%{background:var(--surface2)}71.11%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}75.56%,100%{background:var(--surface2)}}
@keyframes Problem79-h7{0%,77.78%{background:var(--surface2)}82.22%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}86.67%,100%{background:var(--surface2)}}
@keyframes Problem79-h8{0%,88.89%{background:var(--surface2)}93.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}97.78%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem79-goal">Trace a word through adjacent cells, no reuse</div>
      <div className="Problem79-grid"><div key="0" className="Problem79-gr"><span key="0" className="Problem79-cell" style={{ animation: 'Problem79-h0 6s linear infinite' }}>a</span><span key="1" className="Problem79-cell" style={{ animation: 'Problem79-h1 6s linear infinite' }}>b</span><span key="2" className="Problem79-cell" style={{ animation: 'Problem79-h2 6s linear infinite' }}>c</span></div><div key="1" className="Problem79-gr"><span key="3" className="Problem79-cell" style={{ animation: 'Problem79-h3 6s linear infinite' }}>d</span><span key="4" className="Problem79-cell" style={{ animation: 'Problem79-h4 6s linear infinite' }}>e</span><span key="5" className="Problem79-cell" style={{ animation: 'Problem79-h5 6s linear infinite' }}>f</span></div><div key="2" className="Problem79-gr"><span key="6" className="Problem79-cell" style={{ animation: 'Problem79-h6 6s linear infinite' }}>g</span><span key="7" className="Problem79-cell" style={{ animation: 'Problem79-h7 6s linear infinite' }}>h</span><span key="8" className="Problem79-cell" style={{ animation: 'Problem79-h8 6s linear infinite' }}>i</span></div></div>
      <div className="Problem79-cap"><span style={{ animationDelay: '0s' }}>Start at a cell that matches the first letter</span><span style={{ animationDelay: '3s' }}>Step to a neighbour that matches the next</span><span style={{ animationDelay: '6s' }}>Mark cells used on this path</span></div>
    </div>
  );
}
