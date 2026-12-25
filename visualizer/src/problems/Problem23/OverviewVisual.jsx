export default function OverviewVisual() {
  return (
    <div className="Problem23-wrap" role="img" aria-label="Merge k sorted lists into one">
      <style>{`
.Problem23-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem23-goal{font-weight:600;text-align:center;max-width:520px}
.Problem23-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem23-cell,.Problem23-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem23-box{min-width:90px}
.Problem23-arrow{color:var(--text-dim)}
.Problem23-grid{display:flex;flex-direction:column;gap:4px}
.Problem23-gr{display:flex;gap:4px;justify-content:center}
.Problem23-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem23-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem23-th{color:var(--text-dim);font-weight:600}
.Problem23-td{min-width:70px;text-align:center;font-family:monospace}
.Problem23-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem23-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem23-cap 9s infinite}
@keyframes Problem23-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem23-wrap *{animation:none !important}.Problem23-cap span:first-child{opacity:1}}
@keyframes Problem23-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem23-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem23-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem23-goal">Merge k sorted lists into one</div>
      <div className="Problem23-tbl" role="presentation"><div className="Problem23-tr Problem23-th"><span key="h0" className="Problem23-td">list 1</span><span key="h1" className="Problem23-td">list 2</span><span key="h2" className="Problem23-td">list 3</span></div><div key="r0" className="Problem23-tr" style={{ animation: 'Problem23-h0 6s linear infinite' }}><span key="c0" className="Problem23-td">1</span><span key="c1" className="Problem23-td">4</span><span key="c2" className="Problem23-td">7</span></div><div key="r1" className="Problem23-tr" style={{ animation: 'Problem23-h1 6s linear infinite' }}><span key="c0" className="Problem23-td">2</span><span key="c1" className="Problem23-td">5</span><span key="c2" className="Problem23-td">8</span></div><div key="r2" className="Problem23-tr" style={{ animation: 'Problem23-h2 6s linear infinite' }}><span key="c0" className="Problem23-td">3</span><span key="c1" className="Problem23-td">6</span><span key="c2" className="Problem23-td">9</span></div></div>
      <div className="Problem23-cap"><span style={{ animationDelay: '0s' }}>Compare the heads of all lists</span><span style={{ animationDelay: '3s' }}>Take the smallest head</span><span style={{ animationDelay: '6s' }}>Advance that list</span></div>
    </div>
  );
}
