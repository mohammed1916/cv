export default function OverviewVisual() {
  return (
    <div className="Problem185-wrap" role="img" aria-label="Employees in the top three salaries of their department">
      <style>{`
.Problem185-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem185-goal{font-weight:600;text-align:center;max-width:520px}
.Problem185-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem185-cell,.Problem185-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem185-box{min-width:90px}
.Problem185-arrow{color:var(--text-dim)}
.Problem185-grid{display:flex;flex-direction:column;gap:4px}
.Problem185-gr{display:flex;gap:4px;justify-content:center}
.Problem185-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem185-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem185-th{color:var(--text-dim);font-weight:600}
.Problem185-td{min-width:70px;text-align:center;font-family:monospace}
.Problem185-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem185-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem185-cap 9s infinite}
@keyframes Problem185-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem185-wrap *{animation:none !important}.Problem185-cap span:first-child{opacity:1}}
@keyframes Problem185-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem185-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem185-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem185-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem185-goal">Employees in the top three salaries of their department</div>
      <div className="Problem185-tbl" role="presentation"><div className="Problem185-tr Problem185-th"><span key="h0" className="Problem185-td">dept</span><span key="h1" className="Problem185-td">salary</span><span key="h2" className="Problem185-td">rank</span></div><div key="r0" className="Problem185-tr" style={{ animation: 'Problem185-h0 6s linear infinite' }}><span key="c0" className="Problem185-td">IT</span><span key="c1" className="Problem185-td">90</span><span key="c2" className="Problem185-td">1</span></div><div key="r1" className="Problem185-tr" style={{ animation: 'Problem185-h1 6s linear infinite' }}><span key="c0" className="Problem185-td">IT</span><span key="c1" className="Problem185-td">80</span><span key="c2" className="Problem185-td">2</span></div><div key="r2" className="Problem185-tr" style={{ animation: 'Problem185-h2 6s linear infinite' }}><span key="c0" className="Problem185-td">IT</span><span key="c1" className="Problem185-td">70</span><span key="c2" className="Problem185-td">3</span></div><div key="r3" className="Problem185-tr" style={{ animation: 'Problem185-h3 6s linear infinite' }}><span key="c0" className="Problem185-td">IT</span><span key="c1" className="Problem185-td">60</span><span key="c2" className="Problem185-td">4</span></div></div>
      <div className="Problem185-cap"><span style={{ animationDelay: '0s' }}>Rank distinct salaries in each department</span><span style={{ animationDelay: '3s' }}>Keep those ranked 1 to 3</span><span style={{ animationDelay: '6s' }}>Ties at a rank all count</span></div>
    </div>
  );
}
