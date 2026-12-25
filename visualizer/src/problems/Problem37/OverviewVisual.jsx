export default function OverviewVisual() {
  return (
    <div className="Problem37-wrap" role="img" aria-label="Fill empty cells so every unit holds 1 to 9">
      <style>{`
.Problem37-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem37-goal{font-weight:600;text-align:center;max-width:520px}
.Problem37-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem37-cell,.Problem37-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem37-box{min-width:90px}
.Problem37-arrow{color:var(--text-dim)}
.Problem37-grid{display:flex;flex-direction:column;gap:4px}
.Problem37-gr{display:flex;gap:4px;justify-content:center}
.Problem37-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem37-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem37-th{color:var(--text-dim);font-weight:600}
.Problem37-td{min-width:70px;text-align:center;font-family:monospace}
.Problem37-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem37-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem37-cap 9s infinite}
@keyframes Problem37-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem37-wrap *{animation:none !important}.Problem37-cap span:first-child{opacity:1}}
@keyframes Problem37-h0{0%,0.00%{background:var(--surface2)}4.44%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}8.89%,100%{background:var(--surface2)}}
@keyframes Problem37-h1{0%,11.11%{background:var(--surface2)}15.56%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem37-h2{0%,22.22%{background:var(--surface2)}26.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}31.11%,100%{background:var(--surface2)}}
@keyframes Problem37-h3{0%,33.33%{background:var(--surface2)}37.78%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}42.22%,100%{background:var(--surface2)}}
@keyframes Problem37-h4{0%,44.44%{background:var(--surface2)}48.89%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}53.33%,100%{background:var(--surface2)}}
@keyframes Problem37-h5{0%,55.56%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}64.44%,100%{background:var(--surface2)}}
@keyframes Problem37-h6{0%,66.67%{background:var(--surface2)}71.11%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}75.56%,100%{background:var(--surface2)}}
@keyframes Problem37-h7{0%,77.78%{background:var(--surface2)}82.22%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}86.67%,100%{background:var(--surface2)}}
@keyframes Problem37-h8{0%,88.89%{background:var(--surface2)}93.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}97.78%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem37-goal">Fill empty cells so every unit holds 1 to 9</div>
      <div className="Problem37-grid"><div key="0" className="Problem37-gr"><span key="0" className="Problem37-cell" style={{ animation: 'Problem37-h0 6s linear infinite' }}>5</span><span key="1" className="Problem37-cell" style={{ animation: 'Problem37-h1 6s linear infinite' }}>.</span><span key="2" className="Problem37-cell" style={{ animation: 'Problem37-h2 6s linear infinite' }}>.</span></div><div key="1" className="Problem37-gr"><span key="3" className="Problem37-cell" style={{ animation: 'Problem37-h3 6s linear infinite' }}>.</span><span key="4" className="Problem37-cell" style={{ animation: 'Problem37-h4 6s linear infinite' }}>1</span><span key="5" className="Problem37-cell" style={{ animation: 'Problem37-h5 6s linear infinite' }}>.</span></div><div key="2" className="Problem37-gr"><span key="6" className="Problem37-cell" style={{ animation: 'Problem37-h6 6s linear infinite' }}>.</span><span key="7" className="Problem37-cell" style={{ animation: 'Problem37-h7 6s linear infinite' }}>.</span><span key="8" className="Problem37-cell" style={{ animation: 'Problem37-h8 6s linear infinite' }}>9</span></div></div>
      <div className="Problem37-cap"><span style={{ animationDelay: '0s' }}>Try a digit in an empty cell</span><span style={{ animationDelay: '3s' }}>Check its row, column and box</span><span style={{ animationDelay: '6s' }}>Backtrack when stuck</span></div>
    </div>
  );
}
