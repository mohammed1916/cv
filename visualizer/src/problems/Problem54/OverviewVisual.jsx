export default function OverviewVisual() {
  return (
    <div className="Problem54-wrap" role="img" aria-label="Walk the matrix in spiral order">
      <style>{`
.Problem54-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem54-goal{font-weight:600;text-align:center;max-width:520px}
.Problem54-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem54-cell,.Problem54-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem54-box{min-width:90px}
.Problem54-arrow{color:var(--text-dim)}
.Problem54-grid{display:flex;flex-direction:column;gap:4px}
.Problem54-gr{display:flex;gap:4px;justify-content:center}
.Problem54-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem54-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem54-th{color:var(--text-dim);font-weight:600}
.Problem54-td{min-width:70px;text-align:center;font-family:monospace}
.Problem54-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem54-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem54-cap 9s infinite}
@keyframes Problem54-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem54-wrap *{animation:none !important}.Problem54-cap span:first-child{opacity:1}}
@keyframes Problem54-h0{0%,0.00%{background:var(--surface2)}4.44%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}8.89%,100%{background:var(--surface2)}}
@keyframes Problem54-h1{0%,11.11%{background:var(--surface2)}15.56%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem54-h2{0%,22.22%{background:var(--surface2)}26.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}31.11%,100%{background:var(--surface2)}}
@keyframes Problem54-h3{0%,33.33%{background:var(--surface2)}37.78%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}42.22%,100%{background:var(--surface2)}}
@keyframes Problem54-h4{0%,44.44%{background:var(--surface2)}48.89%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}53.33%,100%{background:var(--surface2)}}
@keyframes Problem54-h5{0%,55.56%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}64.44%,100%{background:var(--surface2)}}
@keyframes Problem54-h6{0%,66.67%{background:var(--surface2)}71.11%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}75.56%,100%{background:var(--surface2)}}
@keyframes Problem54-h7{0%,77.78%{background:var(--surface2)}82.22%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}86.67%,100%{background:var(--surface2)}}
@keyframes Problem54-h8{0%,88.89%{background:var(--surface2)}93.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}97.78%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem54-goal">Walk the matrix in spiral order</div>
      <div className="Problem54-grid"><div key="0" className="Problem54-gr"><span key="0" className="Problem54-cell" style={{ animation: 'Problem54-h0 6s linear infinite' }}>a</span><span key="1" className="Problem54-cell" style={{ animation: 'Problem54-h1 6s linear infinite' }}>b</span><span key="2" className="Problem54-cell" style={{ animation: 'Problem54-h2 6s linear infinite' }}>c</span></div><div key="1" className="Problem54-gr"><span key="3" className="Problem54-cell" style={{ animation: 'Problem54-h3 6s linear infinite' }}>d</span><span key="4" className="Problem54-cell" style={{ animation: 'Problem54-h4 6s linear infinite' }}>e</span><span key="5" className="Problem54-cell" style={{ animation: 'Problem54-h5 6s linear infinite' }}>f</span></div><div key="2" className="Problem54-gr"><span key="6" className="Problem54-cell" style={{ animation: 'Problem54-h6 6s linear infinite' }}>g</span><span key="7" className="Problem54-cell" style={{ animation: 'Problem54-h7 6s linear infinite' }}>h</span><span key="8" className="Problem54-cell" style={{ animation: 'Problem54-h8 6s linear infinite' }}>i</span></div></div>
      <div className="Problem54-cap"><span style={{ animationDelay: '0s' }}>Go right along the top row</span><span style={{ animationDelay: '3s' }}>Go down the right edge</span><span style={{ animationDelay: '6s' }}>Shrink the boundary after each turn</span></div>
    </div>
  );
}
