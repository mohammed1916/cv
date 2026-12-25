export default function OverviewVisual() {
  return (
    <div className="Problem177-wrap" role="img" aria-label="Nth highest distinct salary, or null">
      <style>{`
.Problem177-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem177-goal{font-weight:600;text-align:center;max-width:520px}
.Problem177-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem177-cell,.Problem177-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem177-box{min-width:90px}
.Problem177-arrow{color:var(--text-dim)}
.Problem177-grid{display:flex;flex-direction:column;gap:4px}
.Problem177-gr{display:flex;gap:4px;justify-content:center}
.Problem177-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem177-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem177-th{color:var(--text-dim);font-weight:600}
.Problem177-td{min-width:70px;text-align:center;font-family:monospace}
.Problem177-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem177-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem177-cap 9s infinite}
@keyframes Problem177-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem177-wrap *{animation:none !important}.Problem177-cap span:first-child{opacity:1}}
@keyframes Problem177-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem177-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem177-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem177-goal">Nth highest distinct salary, or null</div>
      <div className="Problem177-tbl" role="presentation"><div className="Problem177-tr Problem177-th"><span key="h0" className="Problem177-td">salary</span><span key="h1" className="Problem177-td">n</span></div><div key="r0" className="Problem177-tr" style={{ animation: 'Problem177-h0 6s linear infinite' }}><span key="c0" className="Problem177-td">40</span><span key="c1" className="Problem177-td"></span></div><div key="r1" className="Problem177-tr" style={{ animation: 'Problem177-h1 6s linear infinite' }}><span key="c0" className="Problem177-td">70</span><span key="c1" className="Problem177-td"></span></div><div key="r2" className="Problem177-tr" style={{ animation: 'Problem177-h2 6s linear infinite' }}><span key="c0" className="Problem177-td">55</span><span key="c1" className="Problem177-td">2</span></div></div>
      <div className="Problem177-cap"><span style={{ animationDelay: '0s' }}>Remove duplicates</span><span style={{ animationDelay: '3s' }}>Sort high to low</span><span style={{ animationDelay: '6s' }}>Pick the nth value or null</span></div>
    </div>
  );
}
