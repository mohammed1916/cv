export default function OverviewVisual() {
  return (
    <div className="Problem194-wrap" role="img" aria-label="Transpose a space-separated table">
      <style>{`
.Problem194-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem194-goal{font-weight:600;text-align:center;max-width:520px}
.Problem194-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem194-cell,.Problem194-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem194-box{min-width:90px}
.Problem194-arrow{color:var(--text-dim)}
.Problem194-grid{display:flex;flex-direction:column;gap:4px}
.Problem194-gr{display:flex;gap:4px;justify-content:center}
.Problem194-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem194-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem194-th{color:var(--text-dim);font-weight:600}
.Problem194-td{min-width:70px;text-align:center;font-family:monospace}
.Problem194-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem194-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem194-cap 9s infinite}
@keyframes Problem194-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem194-wrap *{animation:none !important}.Problem194-cap span:first-child{opacity:1}}
@keyframes Problem194-h0{0%,0.00%{background:var(--surface2)}40.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}80.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem194-goal">Transpose a space-separated table</div>
      <div className="Problem194-tbl" role="presentation"><div className="Problem194-tr Problem194-th"><span key="h0" className="Problem194-td">row 1</span><span key="h1" className="Problem194-td">row 2</span></div><div key="r0" className="Problem194-tr" style={{ animation: 'Problem194-h0 6s linear infinite' }}><span key="c0" className="Problem194-td">a b c</span><span key="c1" className="Problem194-td">d e f</span></div></div>
      <div className="Problem194-cap"><span style={{ animationDelay: '0s' }}>Column c becomes line c</span><span style={{ animationDelay: '3s' }}>Print each column across rows</span><span style={{ animationDelay: '6s' }}>Repeat for every column</span></div>
    </div>
  );
}
