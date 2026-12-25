export default function OverviewVisual() {
  return (
    <div className="Problem196-wrap" role="img" aria-label="Delete duplicate emails, keep the smallest id">
      <style>{`
.Problem196-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem196-goal{font-weight:600;text-align:center;max-width:520px}
.Problem196-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem196-cell,.Problem196-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem196-box{min-width:90px}
.Problem196-arrow{color:var(--text-dim)}
.Problem196-grid{display:flex;flex-direction:column;gap:4px}
.Problem196-gr{display:flex;gap:4px;justify-content:center}
.Problem196-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem196-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem196-th{color:var(--text-dim);font-weight:600}
.Problem196-td{min-width:70px;text-align:center;font-family:monospace}
.Problem196-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem196-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem196-cap 9s infinite}
@keyframes Problem196-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem196-wrap *{animation:none !important}.Problem196-cap span:first-child{opacity:1}}
@keyframes Problem196-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem196-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem196-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem196-goal">Delete duplicate emails, keep the smallest id</div>
      <div className="Problem196-tbl" role="presentation"><div className="Problem196-tr Problem196-th"><span key="h0" className="Problem196-td">id</span><span key="h1" className="Problem196-td">email</span></div><div key="r0" className="Problem196-tr" style={{ animation: 'Problem196-h0 6s linear infinite' }}><span key="c0" className="Problem196-td">1</span><span key="c1" className="Problem196-td">a@x</span></div><div key="r1" className="Problem196-tr" style={{ animation: 'Problem196-h1 6s linear infinite' }}><span key="c0" className="Problem196-td">2</span><span key="c1" className="Problem196-td">b@x</span></div><div key="r2" className="Problem196-tr" style={{ animation: 'Problem196-h2 6s linear infinite' }}><span key="c0" className="Problem196-td">3</span><span key="c1" className="Problem196-td">a@x</span></div></div>
      <div className="Problem196-cap"><span style={{ animationDelay: '0s' }}>Group rows by email</span><span style={{ animationDelay: '3s' }}>Keep the smallest id in each group</span><span style={{ animationDelay: '6s' }}>Delete the rest</span></div>
    </div>
  );
}
