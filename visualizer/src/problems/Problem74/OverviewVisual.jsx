export default function OverviewVisual() {
  return (
    <div className="Problem74-wrap" role="img" aria-label="Search a matrix that reads as one sorted list">
      <style>{`
.Problem74-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem74-goal{font-weight:600;text-align:center;max-width:520px}
.Problem74-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem74-cell,.Problem74-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem74-box{min-width:90px}
.Problem74-arrow{color:var(--text-dim)}
.Problem74-grid{display:flex;flex-direction:column;gap:4px}
.Problem74-gr{display:flex;gap:4px;justify-content:center}
.Problem74-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem74-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem74-th{color:var(--text-dim);font-weight:600}
.Problem74-td{min-width:70px;text-align:center;font-family:monospace}
.Problem74-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem74-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem74-cap 9s infinite}
@keyframes Problem74-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem74-wrap *{animation:none !important}.Problem74-cap span:first-child{opacity:1}}
@keyframes Problem74-h0{0%,0.00%{background:var(--surface2)}6.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}13.33%,100%{background:var(--surface2)}}
@keyframes Problem74-h1{0%,16.67%{background:var(--surface2)}23.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}30.00%,100%{background:var(--surface2)}}
@keyframes Problem74-h2{0%,33.33%{background:var(--surface2)}40.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}46.67%,100%{background:var(--surface2)}}
@keyframes Problem74-h3{0%,50.00%{background:var(--surface2)}56.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}63.33%,100%{background:var(--surface2)}}
@keyframes Problem74-h4{0%,66.67%{background:var(--surface2)}73.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}80.00%,100%{background:var(--surface2)}}
@keyframes Problem74-h5{0%,83.33%{background:var(--surface2)}90.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.67%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem74-goal">Search a matrix that reads as one sorted list</div>
      <div className="Problem74-grid"><div key="0" className="Problem74-gr"><span key="0" className="Problem74-cell" style={{ animation: 'Problem74-h0 6s linear infinite' }}>2</span><span key="1" className="Problem74-cell" style={{ animation: 'Problem74-h1 6s linear infinite' }}>5</span><span key="2" className="Problem74-cell" style={{ animation: 'Problem74-h2 6s linear infinite' }}>8</span></div><div key="1" className="Problem74-gr"><span key="3" className="Problem74-cell" style={{ animation: 'Problem74-h3 6s linear infinite' }}>9</span><span key="4" className="Problem74-cell" style={{ animation: 'Problem74-h4 6s linear infinite' }}>12</span><span key="5" className="Problem74-cell" style={{ animation: 'Problem74-h5 6s linear infinite' }}>15</span></div></div>
      <div className="Problem74-cap"><span style={{ animationDelay: '0s' }}>Map a flat index to row and column</span><span style={{ animationDelay: '3s' }}>Binary search over the flat index</span><span style={{ animationDelay: '6s' }}>Compare the cell with the target</span></div>
    </div>
  );
}
