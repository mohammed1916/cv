export default function OverviewVisual() {
  return (
    <div className="Problem146-wrap" role="img" aria-label="LRU cache with fixed capacity">
      <style>{`
.Problem146-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem146-goal{font-weight:600;text-align:center;max-width:520px}
.Problem146-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem146-cell,.Problem146-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem146-box{min-width:90px}
.Problem146-arrow{color:var(--text-dim)}
.Problem146-grid{display:flex;flex-direction:column;gap:4px}
.Problem146-gr{display:flex;gap:4px;justify-content:center}
.Problem146-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem146-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem146-th{color:var(--text-dim);font-weight:600}
.Problem146-td{min-width:70px;text-align:center;font-family:monospace}
.Problem146-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem146-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem146-cap 9s infinite}
@keyframes Problem146-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem146-wrap *{animation:none !important}.Problem146-cap span:first-child{opacity:1}}
@keyframes Problem146-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem146-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem146-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem146-goal">LRU cache with fixed capacity</div>
      <div className="Problem146-tbl" role="presentation"><div className="Problem146-tr Problem146-th"><span key="h0" className="Problem146-td">op</span><span key="h1" className="Problem146-td">key</span><span key="h2" className="Problem146-td">value</span></div><div key="r0" className="Problem146-tr" style={{ animation: 'Problem146-h0 6s linear infinite' }}><span key="c0" className="Problem146-td">put</span><span key="c1" className="Problem146-td">a</span><span key="c2" className="Problem146-td">1</span></div><div key="r1" className="Problem146-tr" style={{ animation: 'Problem146-h1 6s linear infinite' }}><span key="c0" className="Problem146-td">put</span><span key="c1" className="Problem146-td">b</span><span key="c2" className="Problem146-td">2</span></div><div key="r2" className="Problem146-tr" style={{ animation: 'Problem146-h2 6s linear infinite' }}><span key="c0" className="Problem146-td">get</span><span key="c1" className="Problem146-td">a</span><span key="c2" className="Problem146-td">1</span></div></div>
      <div className="Problem146-cap"><span style={{ animationDelay: '0s' }}>Get or put moves the key to the front</span><span style={{ animationDelay: '3s' }}>Full cache drops the back key</span><span style={{ animationDelay: '6s' }}>Each lookup stays constant time</span></div>
    </div>
  );
}
