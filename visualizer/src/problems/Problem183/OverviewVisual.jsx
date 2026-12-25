export default function OverviewVisual() {
  return (
    <div className="Problem183-wrap" role="img" aria-label="Customers who never placed an order">
      <style>{`
.Problem183-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem183-goal{font-weight:600;text-align:center;max-width:520px}
.Problem183-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem183-cell,.Problem183-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem183-box{min-width:90px}
.Problem183-arrow{color:var(--text-dim)}
.Problem183-grid{display:flex;flex-direction:column;gap:4px}
.Problem183-gr{display:flex;gap:4px;justify-content:center}
.Problem183-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem183-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem183-th{color:var(--text-dim);font-weight:600}
.Problem183-td{min-width:70px;text-align:center;font-family:monospace}
.Problem183-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem183-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem183-cap 9s infinite}
@keyframes Problem183-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem183-wrap *{animation:none !important}.Problem183-cap span:first-child{opacity:1}}
@keyframes Problem183-h0{0%,0.00%{background:var(--surface2)}20.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}40.00%,100%{background:var(--surface2)}}
@keyframes Problem183-h1{0%,50.00%{background:var(--surface2)}70.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}90.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem183-goal">Customers who never placed an order</div>
      <div className="Problem183-tbl" role="presentation"><div className="Problem183-tr Problem183-th"><span key="h0" className="Problem183-td">customer</span><span key="h1" className="Problem183-td">has order</span></div><div key="r0" className="Problem183-tr" style={{ animation: 'Problem183-h0 6s linear infinite' }}><span key="c0" className="Problem183-td">Ana</span><span key="c1" className="Problem183-td">yes</span></div><div key="r1" className="Problem183-tr" style={{ animation: 'Problem183-h1 6s linear infinite' }}><span key="c0" className="Problem183-td">Bo</span><span key="c1" className="Problem183-td">no</span></div></div>
      <div className="Problem183-cap"><span style={{ animationDelay: '0s' }}>Look each customer up in orders</span><span style={{ animationDelay: '3s' }}>No match means no order</span><span style={{ animationDelay: '6s' }}>List those names</span></div>
    </div>
  );
}
