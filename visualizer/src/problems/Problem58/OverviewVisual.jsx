export default function OverviewVisual() {
  return (
    <div className="Problem58-wrap" role="img" aria-label="Length of the last word in a sentence">
      <style>{`
.Problem58-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem58-goal{font-weight:600;text-align:center;max-width:520px}
.Problem58-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem58-cell,.Problem58-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem58-box{min-width:90px}
.Problem58-arrow{color:var(--text-dim)}
.Problem58-grid{display:flex;flex-direction:column;gap:4px}
.Problem58-gr{display:flex;gap:4px;justify-content:center}
.Problem58-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem58-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem58-th{color:var(--text-dim);font-weight:600}
.Problem58-td{min-width:70px;text-align:center;font-family:monospace}
.Problem58-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem58-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem58-cap 9s infinite}
@keyframes Problem58-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem58-wrap *{animation:none !important}.Problem58-cap span:first-child{opacity:1}}
@keyframes Problem58-h0{0%,0.00%{background:var(--surface2)}5.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}10.00%,100%{background:var(--surface2)}}
@keyframes Problem58-h1{0%,12.50%{background:var(--surface2)}17.50%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}22.50%,100%{background:var(--surface2)}}
@keyframes Problem58-h2{0%,25.00%{background:var(--surface2)}30.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}35.00%,100%{background:var(--surface2)}}
@keyframes Problem58-h3{0%,37.50%{background:var(--surface2)}42.50%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}47.50%,100%{background:var(--surface2)}}
@keyframes Problem58-h4{0%,50.00%{background:var(--surface2)}55.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem58-h5{0%,62.50%{background:var(--surface2)}67.50%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}72.50%,100%{background:var(--surface2)}}
@keyframes Problem58-h6{0%,75.00%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}85.00%,100%{background:var(--surface2)}}
@keyframes Problem58-h7{0%,87.50%{background:var(--surface2)}92.50%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}97.50%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem58-goal">Length of the last word in a sentence</div>
      <div className="Problem58-row"><span key="0" className="Problem58-cell" style={{ animation: 'Problem58-h0 6s linear infinite' }}>r</span><span key="1" className="Problem58-cell" style={{ animation: 'Problem58-h1 6s linear infinite' }}>o</span><span key="2" className="Problem58-cell" style={{ animation: 'Problem58-h2 6s linear infinite' }}>c</span><span key="3" className="Problem58-cell" style={{ animation: 'Problem58-h3 6s linear infinite' }}>k</span><span key="4" className="Problem58-cell" style={{ animation: 'Problem58-h4 6s linear infinite' }}>e</span><span key="5" className="Problem58-cell" style={{ animation: 'Problem58-h5 6s linear infinite' }}>t</span><span key="6" className="Problem58-cell" style={{ animation: 'Problem58-h6 6s linear infinite' }}> </span><span key="7" className="Problem58-cell" style={{ animation: 'Problem58-h7 6s linear infinite' }}> </span></div>
      <div className="Problem58-cap"><span style={{ animationDelay: '0s' }}>Skip trailing spaces</span><span style={{ animationDelay: '3s' }}>Count letters backwards</span><span style={{ animationDelay: '6s' }}>Stop at the next space</span></div>
    </div>
  );
}
