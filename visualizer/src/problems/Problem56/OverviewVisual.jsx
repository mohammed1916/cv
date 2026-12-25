export default function OverviewVisual() {
  return (
    <div className="Problem56-wrap" role="img" aria-label="Merge intervals that overlap or touch">
      <style>{`
.Problem56-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem56-goal{font-weight:600;text-align:center;max-width:520px}
.Problem56-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem56-cell,.Problem56-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem56-box{min-width:90px}
.Problem56-arrow{color:var(--text-dim)}
.Problem56-grid{display:flex;flex-direction:column;gap:4px}
.Problem56-gr{display:flex;gap:4px;justify-content:center}
.Problem56-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem56-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem56-th{color:var(--text-dim);font-weight:600}
.Problem56-td{min-width:70px;text-align:center;font-family:monospace}
.Problem56-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem56-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem56-cap 9s infinite}
@keyframes Problem56-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem56-wrap *{animation:none !important}.Problem56-cap span:first-child{opacity:1}}
@keyframes Problem56-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem56-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem56-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem56-goal">Merge intervals that overlap or touch</div>
      <div className="Problem56-tbl" role="presentation"><div className="Problem56-tr Problem56-th"><span key="h0" className="Problem56-td">start</span><span key="h1" className="Problem56-td">end</span></div><div key="r0" className="Problem56-tr" style={{ animation: 'Problem56-h0 6s linear infinite' }}><span key="c0" className="Problem56-td">2</span><span key="c1" className="Problem56-td">5</span></div><div key="r1" className="Problem56-tr" style={{ animation: 'Problem56-h1 6s linear infinite' }}><span key="c0" className="Problem56-td">4</span><span key="c1" className="Problem56-td">7</span></div><div key="r2" className="Problem56-tr" style={{ animation: 'Problem56-h2 6s linear infinite' }}><span key="c0" className="Problem56-td">9</span><span key="c1" className="Problem56-td">10</span></div></div>
      <div className="Problem56-cap"><span style={{ animationDelay: '0s' }}>Sort by start</span><span style={{ animationDelay: '3s' }}>Extend while the next start is inside</span><span style={{ animationDelay: '6s' }}>Begin a new group after a gap</span></div>
    </div>
  );
}
