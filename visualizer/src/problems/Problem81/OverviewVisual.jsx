export default function OverviewVisual() {
  return (
    <div className="Problem81-wrap" role="img" aria-label="Search a rotated array that has duplicates">
      <style>{`
.Problem81-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem81-goal{font-weight:600;text-align:center;max-width:520px}
.Problem81-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem81-cell,.Problem81-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem81-box{min-width:90px}
.Problem81-arrow{color:var(--text-dim)}
.Problem81-grid{display:flex;flex-direction:column;gap:4px}
.Problem81-gr{display:flex;gap:4px;justify-content:center}
.Problem81-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem81-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem81-th{color:var(--text-dim);font-weight:600}
.Problem81-td{min-width:70px;text-align:center;font-family:monospace}
.Problem81-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem81-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem81-cap 9s infinite}
@keyframes Problem81-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem81-wrap *{animation:none !important}.Problem81-cap span:first-child{opacity:1}}
@keyframes Problem81-h0{0%,0.00%{background:var(--surface2)}6.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}13.33%,100%{background:var(--surface2)}}
@keyframes Problem81-h1{0%,16.67%{background:var(--surface2)}23.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}30.00%,100%{background:var(--surface2)}}
@keyframes Problem81-h2{0%,33.33%{background:var(--surface2)}40.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}46.67%,100%{background:var(--surface2)}}
@keyframes Problem81-h3{0%,50.00%{background:var(--surface2)}56.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}63.33%,100%{background:var(--surface2)}}
@keyframes Problem81-h4{0%,66.67%{background:var(--surface2)}73.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}80.00%,100%{background:var(--surface2)}}
@keyframes Problem81-h5{0%,83.33%{background:var(--surface2)}90.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.67%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem81-goal">Search a rotated array that has duplicates</div>
      <div className="Problem81-row"><span key="0" className="Problem81-cell" style={{ animation: 'Problem81-h0 6s linear infinite' }}>3</span><span key="1" className="Problem81-cell" style={{ animation: 'Problem81-h1 6s linear infinite' }}>4</span><span key="2" className="Problem81-cell" style={{ animation: 'Problem81-h2 6s linear infinite' }}>4</span><span key="3" className="Problem81-cell" style={{ animation: 'Problem81-h3 6s linear infinite' }}>0</span><span key="4" className="Problem81-cell" style={{ animation: 'Problem81-h4 6s linear infinite' }}>1</span><span key="5" className="Problem81-cell" style={{ animation: 'Problem81-h5 6s linear infinite' }}>2</span></div>
      <div className="Problem81-cap"><span style={{ animationDelay: '0s' }}>Compare the middle with the right end</span><span style={{ animationDelay: '3s' }}>Shrink the side that may hold the target</span><span style={{ animationDelay: '6s' }}>Duplicates can force a linear step</span></div>
    </div>
  );
}
