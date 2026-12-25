export default function OverviewVisual() {
  return (
    <div className="Problem133-wrap" role="img" aria-label="Deep copy a connected graph">
      <style>{`
.Problem133-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem133-goal{font-weight:600;text-align:center;max-width:520px}
.Problem133-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem133-cell,.Problem133-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem133-box{min-width:90px}
.Problem133-arrow{color:var(--text-dim)}
.Problem133-grid{display:flex;flex-direction:column;gap:4px}
.Problem133-gr{display:flex;gap:4px;justify-content:center}
.Problem133-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem133-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem133-th{color:var(--text-dim);font-weight:600}
.Problem133-td{min-width:70px;text-align:center;font-family:monospace}
.Problem133-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem133-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem133-cap 9s infinite}
@keyframes Problem133-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem133-wrap *{animation:none !important}.Problem133-cap span:first-child{opacity:1}}
@keyframes Problem133-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem133-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem133-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem133-goal">Deep copy a connected graph</div>
      <div className="Problem133-tbl" role="presentation"><div className="Problem133-tr Problem133-th"><span key="h0" className="Problem133-td">node</span><span key="h1" className="Problem133-td">neighbours</span></div><div key="r0" className="Problem133-tr" style={{ animation: 'Problem133-h0 6s linear infinite' }}><span key="c0" className="Problem133-td">1</span><span key="c1" className="Problem133-td">2, 4</span></div><div key="r1" className="Problem133-tr" style={{ animation: 'Problem133-h1 6s linear infinite' }}><span key="c0" className="Problem133-td">2</span><span key="c1" className="Problem133-td">1, 3</span></div><div key="r2" className="Problem133-tr" style={{ animation: 'Problem133-h2 6s linear infinite' }}><span key="c0" className="Problem133-td">3</span><span key="c1" className="Problem133-td">2, 4</span></div></div>
      <div className="Problem133-cap"><span style={{ animationDelay: '0s' }}>Copy each node once</span><span style={{ animationDelay: '3s' }}>Map original to copy</span><span style={{ animationDelay: '6s' }}>Link the copied neighbours</span></div>
    </div>
  );
}
