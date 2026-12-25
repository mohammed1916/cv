export default function OverviewVisual() {
  return (
    <div className="Problem119-wrap" role="img" aria-label="Compute one row of Pascal&#39;s triangle">
      <style>{`
.Problem119-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem119-goal{font-weight:600;text-align:center;max-width:520px}
.Problem119-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem119-cell,.Problem119-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem119-box{min-width:90px}
.Problem119-arrow{color:var(--text-dim)}
.Problem119-grid{display:flex;flex-direction:column;gap:4px}
.Problem119-gr{display:flex;gap:4px;justify-content:center}
.Problem119-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem119-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem119-th{color:var(--text-dim);font-weight:600}
.Problem119-td{min-width:70px;text-align:center;font-family:monospace}
.Problem119-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem119-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem119-cap 9s infinite}
@keyframes Problem119-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem119-wrap *{animation:none !important}.Problem119-cap span:first-child{opacity:1}}
@keyframes Problem119-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem119-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem119-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem119-goal">Compute one row of Pascal&#39;s triangle</div>
      <div className="Problem119-tbl" role="presentation"><div className="Problem119-tr Problem119-th"><span key="h0" className="Problem119-td">start</span><span key="h1" className="Problem119-td">step 1</span><span key="h2" className="Problem119-td">step 2</span></div><div key="r0" className="Problem119-tr" style={{ animation: 'Problem119-h0 6s linear infinite' }}><span key="c0" className="Problem119-td">1</span><span key="c1" className="Problem119-td">1</span><span key="c2" className="Problem119-td">1</span></div><div key="r1" className="Problem119-tr" style={{ animation: 'Problem119-h1 6s linear infinite' }}><span key="c0" className="Problem119-td">1</span><span key="c1" className="Problem119-td">2</span><span key="c2" className="Problem119-td">1</span></div><div key="r2" className="Problem119-tr" style={{ animation: 'Problem119-h2 6s linear infinite' }}><span key="c0" className="Problem119-td">1</span><span key="c1" className="Problem119-td">3</span><span key="c2" className="Problem119-td">3</span></div></div>
      <div className="Problem119-cap"><span style={{ animationDelay: '0s' }}>Start from a row of ones</span><span style={{ animationDelay: '3s' }}>Update from right to left</span><span style={{ animationDelay: '6s' }}>The final row is the answer</span></div>
    </div>
  );
}
