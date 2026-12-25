export default function OverviewVisual() {
  return (
    <div className="Problem118-wrap" role="img" aria-label="Build Pascal&#39;s triangle row by row">
      <style>{`
.Problem118-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem118-goal{font-weight:600;text-align:center;max-width:520px}
.Problem118-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem118-cell,.Problem118-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem118-box{min-width:90px}
.Problem118-arrow{color:var(--text-dim)}
.Problem118-grid{display:flex;flex-direction:column;gap:4px}
.Problem118-gr{display:flex;gap:4px;justify-content:center}
.Problem118-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem118-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem118-th{color:var(--text-dim);font-weight:600}
.Problem118-td{min-width:70px;text-align:center;font-family:monospace}
.Problem118-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem118-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem118-cap 9s infinite}
@keyframes Problem118-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem118-wrap *{animation:none !important}.Problem118-cap span:first-child{opacity:1}}
@keyframes Problem118-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem118-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem118-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem118-goal">Build Pascal&#39;s triangle row by row</div>
      <div className="Problem118-tbl" role="presentation"><div className="Problem118-tr Problem118-th"><span key="h0" className="Problem118-td">row</span><span key="h1" className="Problem118-td">entries</span></div><div key="r0" className="Problem118-tr" style={{ animation: 'Problem118-h0 6s linear infinite' }}><span key="c0" className="Problem118-td">1</span><span key="c1" className="Problem118-td">1</span></div><div key="r1" className="Problem118-tr" style={{ animation: 'Problem118-h1 6s linear infinite' }}><span key="c0" className="Problem118-td">2</span><span key="c1" className="Problem118-td">1 1</span></div><div key="r2" className="Problem118-tr" style={{ animation: 'Problem118-h2 6s linear infinite' }}><span key="c0" className="Problem118-td">3</span><span key="c1" className="Problem118-td">1 2 1</span></div></div>
      <div className="Problem118-cap"><span style={{ animationDelay: '0s' }}>Edge entries are 1</span><span style={{ animationDelay: '3s' }}>Each interior entry is the sum of two above</span><span style={{ animationDelay: '6s' }}>Append each finished row</span></div>
    </div>
  );
}
