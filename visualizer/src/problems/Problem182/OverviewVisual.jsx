export default function OverviewVisual() {
  return (
    <div className="Problem182-wrap" role="img" aria-label="Emails that appear more than once">
      <style>{`
.Problem182-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem182-goal{font-weight:600;text-align:center;max-width:520px}
.Problem182-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem182-cell,.Problem182-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem182-box{min-width:90px}
.Problem182-arrow{color:var(--text-dim)}
.Problem182-grid{display:flex;flex-direction:column;gap:4px}
.Problem182-gr{display:flex;gap:4px;justify-content:center}
.Problem182-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem182-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem182-th{color:var(--text-dim);font-weight:600}
.Problem182-td{min-width:70px;text-align:center;font-family:monospace}
.Problem182-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem182-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem182-cap 9s infinite}
@keyframes Problem182-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem182-wrap *{animation:none !important}.Problem182-cap span:first-child{opacity:1}}
@keyframes Problem182-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem182-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem182-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem182-goal">Emails that appear more than once</div>
      <div className="Problem182-tbl" role="presentation"><div className="Problem182-tr Problem182-th"><span key="h0" className="Problem182-td">id</span><span key="h1" className="Problem182-td">email</span></div><div key="r0" className="Problem182-tr" style={{ animation: 'Problem182-h0 6s linear infinite' }}><span key="c0" className="Problem182-td">1</span><span key="c1" className="Problem182-td">a@x</span></div><div key="r1" className="Problem182-tr" style={{ animation: 'Problem182-h1 6s linear infinite' }}><span key="c0" className="Problem182-td">2</span><span key="c1" className="Problem182-td">b@x</span></div><div key="r2" className="Problem182-tr" style={{ animation: 'Problem182-h2 6s linear infinite' }}><span key="c0" className="Problem182-td">3</span><span key="c1" className="Problem182-td">a@x</span></div></div>
      <div className="Problem182-cap"><span style={{ animationDelay: '0s' }}>Group rows by email</span><span style={{ animationDelay: '3s' }}>Keep groups with count over 1</span><span style={{ animationDelay: '6s' }}>List each email once</span></div>
    </div>
  );
}
