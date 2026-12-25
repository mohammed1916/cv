export default function OverviewVisual() {
  return (
    <div className="Problem2-wrap" role="img" aria-label="Add two digit lists column by column, carrying">
      <style>{`
.Problem2-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem2-goal{font-weight:600;text-align:center;max-width:520px}
.Problem2-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem2-cell,.Problem2-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem2-box{min-width:90px}
.Problem2-arrow{color:var(--text-dim)}
.Problem2-grid{display:flex;flex-direction:column;gap:4px}
.Problem2-gr{display:flex;gap:4px;justify-content:center}
.Problem2-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem2-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem2-th{color:var(--text-dim);font-weight:600}
.Problem2-td{min-width:70px;text-align:center;font-family:monospace}
.Problem2-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem2-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem2-cap 9s infinite}
@keyframes Problem2-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem2-wrap *{animation:none !important}.Problem2-cap span:first-child{opacity:1}}
@keyframes Problem2-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem2-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem2-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem2-goal">Add two digit lists column by column, carrying</div>
      <div className="Problem2-row"><span key="0" className="Problem2-cell" style={{ animation: 'Problem2-h0 6s linear infinite' }}>2</span><span className="Problem2-arrow">→</span><span key="1" className="Problem2-cell" style={{ animation: 'Problem2-h1 6s linear infinite' }}>4</span><span className="Problem2-arrow">→</span><span key="2" className="Problem2-cell" style={{ animation: 'Problem2-h2 6s linear infinite' }}>3</span></div>
      <div className="Problem2-cap"><span style={{ animationDelay: '0s' }}>Add the digits in one column</span><span style={{ animationDelay: '3s' }}>Keep sum mod 10 as the new digit</span><span style={{ animationDelay: '6s' }}>Carry sum div 10 to the next column</span></div>
    </div>
  );
}
