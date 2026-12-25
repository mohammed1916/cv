export default function OverviewVisual() {
  return (
    <div className="MatrixIterationBasics-wrap" role="img" aria-label="Pick one pattern and visit only the cells it selects">
      <style>{`
.MatrixIterationBasics-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.MatrixIterationBasics-goal{font-weight:600;text-align:center;max-width:520px}
.MatrixIterationBasics-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.MatrixIterationBasics-cell,.MatrixIterationBasics-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.MatrixIterationBasics-box{min-width:90px}
.MatrixIterationBasics-arrow{color:var(--text-dim)}
.MatrixIterationBasics-grid{display:flex;flex-direction:column;gap:4px}
.MatrixIterationBasics-gr{display:flex;gap:4px;justify-content:center}
.MatrixIterationBasics-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.MatrixIterationBasics-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.MatrixIterationBasics-th{color:var(--text-dim);font-weight:600}
.MatrixIterationBasics-td{min-width:70px;text-align:center;font-family:monospace}
.MatrixIterationBasics-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.MatrixIterationBasics-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:MatrixIterationBasics-cap 9s infinite}
@keyframes MatrixIterationBasics-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.MatrixIterationBasics-wrap *{animation:none !important}.MatrixIterationBasics-cap span:first-child{opacity:1}}
@keyframes MatrixIterationBasics-h0{0%,0.00%{background:var(--surface2)}4.44%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}8.89%,100%{background:var(--surface2)}}
@keyframes MatrixIterationBasics-h1{0%,11.11%{background:var(--surface2)}15.56%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes MatrixIterationBasics-h2{0%,22.22%{background:var(--surface2)}26.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}31.11%,100%{background:var(--surface2)}}
@keyframes MatrixIterationBasics-h3{0%,33.33%{background:var(--surface2)}37.78%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}42.22%,100%{background:var(--surface2)}}
@keyframes MatrixIterationBasics-h4{0%,44.44%{background:var(--surface2)}48.89%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}53.33%,100%{background:var(--surface2)}}
@keyframes MatrixIterationBasics-h5{0%,55.56%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}64.44%,100%{background:var(--surface2)}}
@keyframes MatrixIterationBasics-h6{0%,66.67%{background:var(--surface2)}71.11%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}75.56%,100%{background:var(--surface2)}}
@keyframes MatrixIterationBasics-h7{0%,77.78%{background:var(--surface2)}82.22%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}86.67%,100%{background:var(--surface2)}}
@keyframes MatrixIterationBasics-h8{0%,88.89%{background:var(--surface2)}93.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}97.78%,100%{background:var(--surface2)}}
`}</style>
      <div className="MatrixIterationBasics-goal">Pick one pattern and visit only the cells it selects</div>
      <div className="MatrixIterationBasics-grid"><div key="0" className="MatrixIterationBasics-gr"><span key="0" className="MatrixIterationBasics-cell" style={{ animation: 'MatrixIterationBasics-h0 6s linear infinite' }}>a</span><span key="1" className="MatrixIterationBasics-cell" style={{ animation: 'MatrixIterationBasics-h1 6s linear infinite' }}>b</span><span key="2" className="MatrixIterationBasics-cell" style={{ animation: 'MatrixIterationBasics-h2 6s linear infinite' }}>c</span></div><div key="1" className="MatrixIterationBasics-gr"><span key="3" className="MatrixIterationBasics-cell" style={{ animation: 'MatrixIterationBasics-h3 6s linear infinite' }}>d</span><span key="4" className="MatrixIterationBasics-cell" style={{ animation: 'MatrixIterationBasics-h4 6s linear infinite' }}>e</span><span key="5" className="MatrixIterationBasics-cell" style={{ animation: 'MatrixIterationBasics-h5 6s linear infinite' }}>f</span></div><div key="2" className="MatrixIterationBasics-gr"><span key="6" className="MatrixIterationBasics-cell" style={{ animation: 'MatrixIterationBasics-h6 6s linear infinite' }}>g</span><span key="7" className="MatrixIterationBasics-cell" style={{ animation: 'MatrixIterationBasics-h7 6s linear infinite' }}>h</span><span key="8" className="MatrixIterationBasics-cell" style={{ animation: 'MatrixIterationBasics-h8 6s linear infinite' }}>i</span></div></div>
      <div className="MatrixIterationBasics-cap"><span style={{ animationDelay: '0s' }}>Choose a pattern: full, upper, lower, diagonal</span><span style={{ animationDelay: '3s' }}>Loop rows and columns with nested loops</span><span style={{ animationDelay: '6s' }}>Keep only the cells the pattern accepts</span></div>
    </div>
  );
}
