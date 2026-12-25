export default function OverviewVisual() {
  return (
    <div className="Problem197-wrap" role="img" aria-label="Days warmer than the day before">
      <style>{`
.Problem197-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem197-goal{font-weight:600;text-align:center;max-width:520px}
.Problem197-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem197-cell,.Problem197-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem197-box{min-width:90px}
.Problem197-arrow{color:var(--text-dim)}
.Problem197-grid{display:flex;flex-direction:column;gap:4px}
.Problem197-gr{display:flex;gap:4px;justify-content:center}
.Problem197-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem197-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem197-th{color:var(--text-dim);font-weight:600}
.Problem197-td{min-width:70px;text-align:center;font-family:monospace}
.Problem197-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem197-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem197-cap 9s infinite}
@keyframes Problem197-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem197-wrap *{animation:none !important}.Problem197-cap span:first-child{opacity:1}}
@keyframes Problem197-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem197-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem197-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem197-goal">Days warmer than the day before</div>
      <div className="Problem197-tbl" role="presentation"><div className="Problem197-tr Problem197-th"><span key="h0" className="Problem197-td">id</span><span key="h1" className="Problem197-td">date</span><span key="h2" className="Problem197-td">temp</span></div><div key="r0" className="Problem197-tr" style={{ animation: 'Problem197-h0 6s linear infinite' }}><span key="c0" className="Problem197-td">1</span><span key="c1" className="Problem197-td">1</span><span key="c2" className="Problem197-td">10</span></div><div key="r1" className="Problem197-tr" style={{ animation: 'Problem197-h1 6s linear infinite' }}><span key="c0" className="Problem197-td">2</span><span key="c1" className="Problem197-td">2</span><span key="c2" className="Problem197-td">25</span></div><div key="r2" className="Problem197-tr" style={{ animation: 'Problem197-h2 6s linear infinite' }}><span key="c0" className="Problem197-td">3</span><span key="c1" className="Problem197-td">3</span><span key="c2" className="Problem197-td">20</span></div></div>
      <div className="Problem197-cap"><span style={{ animationDelay: '0s' }}>Pair each day with the previous day</span><span style={{ animationDelay: '3s' }}>Compare the two temperatures</span><span style={{ animationDelay: '6s' }}>List ids that are warmer</span></div>
    </div>
  );
}
