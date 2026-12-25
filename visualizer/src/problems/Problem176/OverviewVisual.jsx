export default function OverviewVisual() {
  return (
    <div className="Problem176-wrap" role="img" aria-label="Second highest distinct salary, or null">
      <style>{`
.Problem176-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem176-goal{font-weight:600;text-align:center;max-width:520px}
.Problem176-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem176-cell,.Problem176-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem176-box{min-width:90px}
.Problem176-arrow{color:var(--text-dim)}
.Problem176-grid{display:flex;flex-direction:column;gap:4px}
.Problem176-gr{display:flex;gap:4px;justify-content:center}
.Problem176-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem176-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem176-th{color:var(--text-dim);font-weight:600}
.Problem176-td{min-width:70px;text-align:center;font-family:monospace}
.Problem176-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem176-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem176-cap 9s infinite}
@keyframes Problem176-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem176-wrap *{animation:none !important}.Problem176-cap span:first-child{opacity:1}}
@keyframes Problem176-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem176-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem176-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem176-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem176-goal">Second highest distinct salary, or null</div>
      <div className="Problem176-tbl" role="presentation"><div className="Problem176-tr Problem176-th"><span key="h0" className="Problem176-td">salary</span></div><div key="r0" className="Problem176-tr" style={{ animation: 'Problem176-h0 6s linear infinite' }}><span key="c0" className="Problem176-td">40</span></div><div key="r1" className="Problem176-tr" style={{ animation: 'Problem176-h1 6s linear infinite' }}><span key="c0" className="Problem176-td">70</span></div><div key="r2" className="Problem176-tr" style={{ animation: 'Problem176-h2 6s linear infinite' }}><span key="c0" className="Problem176-td">70</span></div><div key="r3" className="Problem176-tr" style={{ animation: 'Problem176-h3 6s linear infinite' }}><span key="c0" className="Problem176-td">55</span></div></div>
      <div className="Problem176-cap"><span style={{ animationDelay: '0s' }}>Remove duplicate salaries</span><span style={{ animationDelay: '3s' }}>Sort high to low</span><span style={{ animationDelay: '6s' }}>Take the second value or null</span></div>
    </div>
  );
}
