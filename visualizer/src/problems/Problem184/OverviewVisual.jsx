export default function OverviewVisual() {
  return (
    <div className="Problem184-wrap" role="img" aria-label="Top earner in each department, ties included">
      <style>{`
.Problem184-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem184-goal{font-weight:600;text-align:center;max-width:520px}
.Problem184-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem184-cell,.Problem184-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem184-box{min-width:90px}
.Problem184-arrow{color:var(--text-dim)}
.Problem184-grid{display:flex;flex-direction:column;gap:4px}
.Problem184-gr{display:flex;gap:4px;justify-content:center}
.Problem184-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem184-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem184-th{color:var(--text-dim);font-weight:600}
.Problem184-td{min-width:70px;text-align:center;font-family:monospace}
.Problem184-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem184-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem184-cap 9s infinite}
@keyframes Problem184-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem184-wrap *{animation:none !important}.Problem184-cap span:first-child{opacity:1}}
@keyframes Problem184-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem184-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem184-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem184-goal">Top earner in each department, ties included</div>
      <div className="Problem184-tbl" role="presentation"><div className="Problem184-tr Problem184-th"><span key="h0" className="Problem184-td">dept</span><span key="h1" className="Problem184-td">salary</span></div><div key="r0" className="Problem184-tr" style={{ animation: 'Problem184-h0 6s linear infinite' }}><span key="c0" className="Problem184-td">IT</span><span key="c1" className="Problem184-td">90</span></div><div key="r1" className="Problem184-tr" style={{ animation: 'Problem184-h1 6s linear infinite' }}><span key="c0" className="Problem184-td">IT</span><span key="c1" className="Problem184-td">90</span></div><div key="r2" className="Problem184-tr" style={{ animation: 'Problem184-h2 6s linear infinite' }}><span key="c0" className="Problem184-td">HR</span><span key="c1" className="Problem184-td">60</span></div></div>
      <div className="Problem184-cap"><span style={{ animationDelay: '0s' }}>Find the max salary per department</span><span style={{ animationDelay: '3s' }}>Match employees to that max</span><span style={{ animationDelay: '6s' }}>Keep all ties</span></div>
    </div>
  );
}
