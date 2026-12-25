export default function OverviewVisual() {
  return (
    <div className="Problem63-wrap" role="img" aria-label="Routes that avoid blocked cells">
      <style>{`
.Problem63-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem63-goal{font-weight:600;text-align:center;max-width:520px}
.Problem63-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem63-cell,.Problem63-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem63-box{min-width:90px}
.Problem63-arrow{color:var(--text-dim)}
.Problem63-grid{display:flex;flex-direction:column;gap:4px}
.Problem63-gr{display:flex;gap:4px;justify-content:center}
.Problem63-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem63-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem63-th{color:var(--text-dim);font-weight:600}
.Problem63-td{min-width:70px;text-align:center;font-family:monospace}
.Problem63-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem63-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem63-cap 9s infinite}
@keyframes Problem63-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem63-wrap *{animation:none !important}.Problem63-cap span:first-child{opacity:1}}
@keyframes Problem63-h0{0%,0.00%{background:var(--surface2)}4.44%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}8.89%,100%{background:var(--surface2)}}
@keyframes Problem63-h1{0%,11.11%{background:var(--surface2)}15.56%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem63-h2{0%,22.22%{background:var(--surface2)}26.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}31.11%,100%{background:var(--surface2)}}
@keyframes Problem63-h3{0%,33.33%{background:var(--surface2)}37.78%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}42.22%,100%{background:var(--surface2)}}
@keyframes Problem63-h4{0%,44.44%{background:var(--surface2)}48.89%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}53.33%,100%{background:var(--surface2)}}
@keyframes Problem63-h5{0%,55.56%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}64.44%,100%{background:var(--surface2)}}
@keyframes Problem63-h6{0%,66.67%{background:var(--surface2)}71.11%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}75.56%,100%{background:var(--surface2)}}
@keyframes Problem63-h7{0%,77.78%{background:var(--surface2)}82.22%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}86.67%,100%{background:var(--surface2)}}
@keyframes Problem63-h8{0%,88.89%{background:var(--surface2)}93.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}97.78%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem63-goal">Routes that avoid blocked cells</div>
      <div className="Problem63-grid"><div key="0" className="Problem63-gr"><span key="0" className="Problem63-cell" style={{ animation: 'Problem63-h0 6s linear infinite' }}>0</span><span key="1" className="Problem63-cell" style={{ animation: 'Problem63-h1 6s linear infinite' }}>0</span><span key="2" className="Problem63-cell" style={{ animation: 'Problem63-h2 6s linear infinite' }}>1</span></div><div key="1" className="Problem63-gr"><span key="3" className="Problem63-cell" style={{ animation: 'Problem63-h3 6s linear infinite' }}>0</span><span key="4" className="Problem63-cell" style={{ animation: 'Problem63-h4 6s linear infinite' }}>0</span><span key="5" className="Problem63-cell" style={{ animation: 'Problem63-h5 6s linear infinite' }}>0</span></div><div key="2" className="Problem63-gr"><span key="6" className="Problem63-cell" style={{ animation: 'Problem63-h6 6s linear infinite' }}>1</span><span key="7" className="Problem63-cell" style={{ animation: 'Problem63-h7 6s linear infinite' }}>0</span><span key="8" className="Problem63-cell" style={{ animation: 'Problem63-h8 6s linear infinite' }}>0</span></div></div>
      <div className="Problem63-cap"><span style={{ animationDelay: '0s' }}>A blocked cell adds zero routes</span><span style={{ animationDelay: '3s' }}>Each open cell sums its top and left</span><span style={{ animationDelay: '6s' }}>Read the bottom-right corner</span></div>
    </div>
  );
}
