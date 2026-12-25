export default function OverviewVisual() {
  return (
    <div className="Problem22-wrap" role="img" aria-label="Every well-formed string of n bracket pairs">
      <style>{`
.Problem22-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem22-goal{font-weight:600;text-align:center;max-width:520px}
.Problem22-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem22-cell,.Problem22-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem22-box{min-width:90px}
.Problem22-arrow{color:var(--text-dim)}
.Problem22-grid{display:flex;flex-direction:column;gap:4px}
.Problem22-gr{display:flex;gap:4px;justify-content:center}
.Problem22-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem22-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem22-th{color:var(--text-dim);font-weight:600}
.Problem22-td{min-width:70px;text-align:center;font-family:monospace}
.Problem22-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem22-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem22-cap 9s infinite}
@keyframes Problem22-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem22-wrap *{animation:none !important}.Problem22-cap span:first-child{opacity:1}}
@keyframes Problem22-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem22-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem22-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem22-goal">Every well-formed string of n bracket pairs</div>
      <div className="Problem22-tbl" role="presentation"><div className="Problem22-tr Problem22-th"><span key="h0" className="Problem22-td">open</span><span key="h1" className="Problem22-td">close</span><span key="h2" className="Problem22-td">built</span></div><div key="r0" className="Problem22-tr" style={{ animation: 'Problem22-h0 6s linear infinite' }}><span key="c0" className="Problem22-td">1</span><span key="c1" className="Problem22-td">0</span><span key="c2" className="Problem22-td">(</span></div><div key="r1" className="Problem22-tr" style={{ animation: 'Problem22-h1 6s linear infinite' }}><span key="c0" className="Problem22-td">2</span><span key="c1" className="Problem22-td">0</span><span key="c2" className="Problem22-td">((</span></div><div key="r2" className="Problem22-tr" style={{ animation: 'Problem22-h2 6s linear infinite' }}><span key="c0" className="Problem22-td">2</span><span key="c1" className="Problem22-td">1</span><span key="c2" className="Problem22-td">(()</span></div></div>
      <div className="Problem22-cap"><span style={{ animationDelay: '0s' }}>Add an opener while any remain</span><span style={{ animationDelay: '3s' }}>Add a closer only if it is allowed</span><span style={{ animationDelay: '6s' }}>Record the string when full</span></div>
    </div>
  );
}
