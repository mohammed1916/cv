export default function OverviewVisual() {
  return (
    <div className="Problem59-wrap" role="img" aria-label="Fill an n by n matrix in clockwise spiral order">
      <style>{`
.Problem59-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem59-goal{font-weight:600;text-align:center;max-width:520px}
.Problem59-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem59-cell,.Problem59-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem59-box{min-width:90px}
.Problem59-arrow{color:var(--text-dim)}
.Problem59-grid{display:flex;flex-direction:column;gap:4px}
.Problem59-gr{display:flex;gap:4px;justify-content:center}
.Problem59-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem59-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem59-th{color:var(--text-dim);font-weight:600}
.Problem59-td{min-width:70px;text-align:center;font-family:monospace}
.Problem59-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem59-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem59-cap 9s infinite}
@keyframes Problem59-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem59-wrap *{animation:none !important}.Problem59-cap span:first-child{opacity:1}}
@keyframes Problem59-h0{0%,0.00%{background:var(--surface2)}2.50%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}5.00%,100%{background:var(--surface2)}}
@keyframes Problem59-h1{0%,6.25%{background:var(--surface2)}8.75%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}11.25%,100%{background:var(--surface2)}}
@keyframes Problem59-h2{0%,12.50%{background:var(--surface2)}15.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}17.50%,100%{background:var(--surface2)}}
@keyframes Problem59-h3{0%,18.75%{background:var(--surface2)}21.25%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}23.75%,100%{background:var(--surface2)}}
@keyframes Problem59-h4{0%,25.00%{background:var(--surface2)}27.50%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}30.00%,100%{background:var(--surface2)}}
@keyframes Problem59-h5{0%,31.25%{background:var(--surface2)}33.75%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}36.25%,100%{background:var(--surface2)}}
@keyframes Problem59-h6{0%,37.50%{background:var(--surface2)}40.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}42.50%,100%{background:var(--surface2)}}
@keyframes Problem59-h7{0%,43.75%{background:var(--surface2)}46.25%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}48.75%,100%{background:var(--surface2)}}
@keyframes Problem59-h8{0%,50.00%{background:var(--surface2)}52.50%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}55.00%,100%{background:var(--surface2)}}
@keyframes Problem59-h9{0%,56.25%{background:var(--surface2)}58.75%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}61.25%,100%{background:var(--surface2)}}
@keyframes Problem59-h10{0%,62.50%{background:var(--surface2)}65.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}67.50%,100%{background:var(--surface2)}}
@keyframes Problem59-h11{0%,68.75%{background:var(--surface2)}71.25%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}73.75%,100%{background:var(--surface2)}}
@keyframes Problem59-h12{0%,75.00%{background:var(--surface2)}77.50%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}80.00%,100%{background:var(--surface2)}}
@keyframes Problem59-h13{0%,81.25%{background:var(--surface2)}83.75%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}86.25%,100%{background:var(--surface2)}}
@keyframes Problem59-h14{0%,87.50%{background:var(--surface2)}90.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}92.50%,100%{background:var(--surface2)}}
@keyframes Problem59-h15{0%,93.75%{background:var(--surface2)}96.25%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}98.75%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem59-goal">Fill an n by n matrix in clockwise spiral order</div>
      <div className="Problem59-grid"><div key="0" className="Problem59-gr"><span key="0" className="Problem59-cell" style={{ animation: 'Problem59-h0 6s linear infinite' }}>1</span><span key="1" className="Problem59-cell" style={{ animation: 'Problem59-h1 6s linear infinite' }}>2</span><span key="2" className="Problem59-cell" style={{ animation: 'Problem59-h2 6s linear infinite' }}>3</span><span key="3" className="Problem59-cell" style={{ animation: 'Problem59-h3 6s linear infinite' }}>4</span></div><div key="1" className="Problem59-gr"><span key="4" className="Problem59-cell" style={{ animation: 'Problem59-h4 6s linear infinite' }}>12</span><span key="5" className="Problem59-cell" style={{ animation: 'Problem59-h5 6s linear infinite' }}>13</span><span key="6" className="Problem59-cell" style={{ animation: 'Problem59-h6 6s linear infinite' }}>14</span><span key="7" className="Problem59-cell" style={{ animation: 'Problem59-h7 6s linear infinite' }}>5</span></div><div key="2" className="Problem59-gr"><span key="8" className="Problem59-cell" style={{ animation: 'Problem59-h8 6s linear infinite' }}>11</span><span key="9" className="Problem59-cell" style={{ animation: 'Problem59-h9 6s linear infinite' }}>16</span><span key="10" className="Problem59-cell" style={{ animation: 'Problem59-h10 6s linear infinite' }}>15</span><span key="11" className="Problem59-cell" style={{ animation: 'Problem59-h11 6s linear infinite' }}>6</span></div><div key="3" className="Problem59-gr"><span key="12" className="Problem59-cell" style={{ animation: 'Problem59-h12 6s linear infinite' }}>10</span><span key="13" className="Problem59-cell" style={{ animation: 'Problem59-h13 6s linear infinite' }}>9</span><span key="14" className="Problem59-cell" style={{ animation: 'Problem59-h14 6s linear infinite' }}>8</span><span key="15" className="Problem59-cell" style={{ animation: 'Problem59-h15 6s linear infinite' }}>7</span></div></div>
      <div className="Problem59-cap"><span style={{ animationDelay: '0s' }}>Fill the top row left to right</span><span style={{ animationDelay: '3s' }}>Fill the right column downward</span><span style={{ animationDelay: '6s' }}>Spiral inward until full</span></div>
    </div>
  );
}
