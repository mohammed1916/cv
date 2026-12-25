export default function OverviewVisual() {
  return (
    <div className="Problem181-wrap" role="img" aria-label="Employees earning more than their manager">
      <style>{`
.Problem181-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem181-goal{font-weight:600;text-align:center;max-width:520px}
.Problem181-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem181-cell,.Problem181-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem181-box{min-width:90px}
.Problem181-arrow{color:var(--text-dim)}
.Problem181-grid{display:flex;flex-direction:column;gap:4px}
.Problem181-gr{display:flex;gap:4px;justify-content:center}
.Problem181-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem181-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem181-th{color:var(--text-dim);font-weight:600}
.Problem181-td{min-width:70px;text-align:center;font-family:monospace}
.Problem181-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem181-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem181-cap 9s infinite}
@keyframes Problem181-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem181-wrap *{animation:none !important}.Problem181-cap span:first-child{opacity:1}}
@keyframes Problem181-h0{0%,0.00%{background:var(--surface2)}20.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}40.00%,100%{background:var(--surface2)}}
@keyframes Problem181-h1{0%,50.00%{background:var(--surface2)}70.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}90.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem181-goal">Employees earning more than their manager</div>
      <div className="Problem181-tbl" role="presentation"><div className="Problem181-tr Problem181-th"><span key="h0" className="Problem181-td">name</span><span key="h1" className="Problem181-td">salary</span><span key="h2" className="Problem181-td">manager</span></div><div key="r0" className="Problem181-tr" style={{ animation: 'Problem181-h0 6s linear infinite' }}><span key="c0" className="Problem181-td">Cy</span><span key="c1" className="Problem181-td">90</span><span key="c2" className="Problem181-td">Di</span></div><div key="r1" className="Problem181-tr" style={{ animation: 'Problem181-h1 6s linear infinite' }}><span key="c0" className="Problem181-td">Di</span><span key="c1" className="Problem181-td">70</span><span key="c2" className="Problem181-td">null</span></div></div>
      <div className="Problem181-cap"><span style={{ animationDelay: '0s' }}>Join each employee to their manager</span><span style={{ animationDelay: '3s' }}>Compare salaries</span><span style={{ animationDelay: '6s' }}>List the names that win</span></div>
    </div>
  );
}
