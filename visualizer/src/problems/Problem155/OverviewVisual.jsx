export default function OverviewVisual() {
  return (
    <div className="Problem155-wrap" role="img" aria-label="Min stack: minimum in constant time">
      <style>{`
.Problem155-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem155-goal{font-weight:600;text-align:center;max-width:520px}
.Problem155-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem155-cell,.Problem155-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem155-box{min-width:90px}
.Problem155-arrow{color:var(--text-dim)}
.Problem155-grid{display:flex;flex-direction:column;gap:4px}
.Problem155-gr{display:flex;gap:4px;justify-content:center}
.Problem155-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem155-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem155-th{color:var(--text-dim);font-weight:600}
.Problem155-td{min-width:70px;text-align:center;font-family:monospace}
.Problem155-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem155-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem155-cap 9s infinite}
@keyframes Problem155-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem155-wrap *{animation:none !important}.Problem155-cap span:first-child{opacity:1}}
@keyframes Problem155-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem155-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem155-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem155-goal">Min stack: minimum in constant time</div>
      <div className="Problem155-tbl" role="presentation"><div className="Problem155-tr Problem155-th"><span key="h0" className="Problem155-td">op</span><span key="h1" className="Problem155-td">value</span><span key="h2" className="Problem155-td">min</span></div><div key="r0" className="Problem155-tr" style={{ animation: 'Problem155-h0 6s linear infinite' }}><span key="c0" className="Problem155-td">push</span><span key="c1" className="Problem155-td">4</span><span key="c2" className="Problem155-td">4</span></div><div key="r1" className="Problem155-tr" style={{ animation: 'Problem155-h1 6s linear infinite' }}><span key="c0" className="Problem155-td">push</span><span key="c1" className="Problem155-td">1</span><span key="c2" className="Problem155-td">1</span></div><div key="r2" className="Problem155-tr" style={{ animation: 'Problem155-h2 6s linear infinite' }}><span key="c0" className="Problem155-td">getMin</span><span key="c1" className="Problem155-td"></span><span key="c2" className="Problem155-td">1</span></div></div>
      <div className="Problem155-cap"><span style={{ animationDelay: '0s' }}>Keep a second stack of minimums</span><span style={{ animationDelay: '3s' }}>Push the min alongside each value</span><span style={{ animationDelay: '6s' }}>Pop both together</span></div>
    </div>
  );
}
