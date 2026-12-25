export default function OverviewVisual() {
  return (
    <div className="Problem138-wrap" role="img" aria-label="Copy a list whose nodes have random pointers">
      <style>{`
.Problem138-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem138-goal{font-weight:600;text-align:center;max-width:520px}
.Problem138-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem138-cell,.Problem138-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem138-box{min-width:90px}
.Problem138-arrow{color:var(--text-dim)}
.Problem138-grid{display:flex;flex-direction:column;gap:4px}
.Problem138-gr{display:flex;gap:4px;justify-content:center}
.Problem138-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem138-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem138-th{color:var(--text-dim);font-weight:600}
.Problem138-td{min-width:70px;text-align:center;font-family:monospace}
.Problem138-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem138-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem138-cap 9s infinite}
@keyframes Problem138-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem138-wrap *{animation:none !important}.Problem138-cap span:first-child{opacity:1}}
@keyframes Problem138-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem138-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem138-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem138-goal">Copy a list whose nodes have random pointers</div>
      <div className="Problem138-tbl" role="presentation"><div className="Problem138-tr Problem138-th"><span key="h0" className="Problem138-td">node</span><span key="h1" className="Problem138-td">value</span><span key="h2" className="Problem138-td">random</span></div><div key="r0" className="Problem138-tr" style={{ animation: 'Problem138-h0 6s linear infinite' }}><span key="c0" className="Problem138-td">A</span><span key="c1" className="Problem138-td">4</span><span key="c2" className="Problem138-td">null</span></div><div key="r1" className="Problem138-tr" style={{ animation: 'Problem138-h1 6s linear infinite' }}><span key="c0" className="Problem138-td">B</span><span key="c1" className="Problem138-td">9</span><span key="c2" className="Problem138-td">A</span></div><div key="r2" className="Problem138-tr" style={{ animation: 'Problem138-h2 6s linear infinite' }}><span key="c0" className="Problem138-td">C</span><span key="c1" className="Problem138-td">2</span><span key="c2" className="Problem138-td">B</span></div></div>
      <div className="Problem138-cap"><span style={{ animationDelay: '0s' }}>Copy each node once</span><span style={{ animationDelay: '3s' }}>Map original to copy</span><span style={{ animationDelay: '6s' }}>Wire next and random pointers</span></div>
    </div>
  );
}
