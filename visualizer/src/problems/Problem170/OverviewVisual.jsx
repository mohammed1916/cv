export default function OverviewVisual() {
  return (
    <div className="Problem170-wrap" role="img" aria-label="Two-sum over a stream of added numbers">
      <style>{`
.Problem170-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem170-goal{font-weight:600;text-align:center;max-width:520px}
.Problem170-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem170-cell,.Problem170-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem170-box{min-width:90px}
.Problem170-arrow{color:var(--text-dim)}
.Problem170-grid{display:flex;flex-direction:column;gap:4px}
.Problem170-gr{display:flex;gap:4px;justify-content:center}
.Problem170-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem170-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem170-th{color:var(--text-dim);font-weight:600}
.Problem170-td{min-width:70px;text-align:center;font-family:monospace}
.Problem170-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem170-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem170-cap 9s infinite}
@keyframes Problem170-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem170-wrap *{animation:none !important}.Problem170-cap span:first-child{opacity:1}}
@keyframes Problem170-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem170-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem170-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem170-goal">Two-sum over a stream of added numbers</div>
      <div className="Problem170-tbl" role="presentation"><div className="Problem170-tr Problem170-th"><span key="h0" className="Problem170-td">call</span><span key="h1" className="Problem170-td">arg</span><span key="h2" className="Problem170-td">result</span></div><div key="r0" className="Problem170-tr" style={{ animation: 'Problem170-h0 6s linear infinite' }}><span key="c0" className="Problem170-td">add</span><span key="c1" className="Problem170-td">4</span><span key="c2" className="Problem170-td"></span></div><div key="r1" className="Problem170-tr" style={{ animation: 'Problem170-h1 6s linear infinite' }}><span key="c0" className="Problem170-td">add</span><span key="c1" className="Problem170-td">9</span><span key="c2" className="Problem170-td"></span></div><div key="r2" className="Problem170-tr" style={{ animation: 'Problem170-h2 6s linear infinite' }}><span key="c0" className="Problem170-td">find</span><span key="c1" className="Problem170-td">13</span><span key="c2" className="Problem170-td">true</span></div></div>
      <div className="Problem170-cap"><span style={{ animationDelay: '0s' }}>Check each new value against seen</span><span style={{ animationDelay: '3s' }}>Store each added value</span><span style={{ animationDelay: '6s' }}>Answer find with a set lookup</span></div>
    </div>
  );
}
