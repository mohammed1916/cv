export default function OverviewVisual() {
  return (
    <div className="Problem66-wrap" role="img" aria-label="Add one to a number stored as digits">
      <style>{`
.Problem66-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem66-goal{font-weight:600;text-align:center;max-width:520px}
.Problem66-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem66-cell,.Problem66-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem66-box{min-width:90px}
.Problem66-arrow{color:var(--text-dim)}
.Problem66-grid{display:flex;flex-direction:column;gap:4px}
.Problem66-gr{display:flex;gap:4px;justify-content:center}
.Problem66-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem66-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem66-th{color:var(--text-dim);font-weight:600}
.Problem66-td{min-width:70px;text-align:center;font-family:monospace}
.Problem66-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem66-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem66-cap 9s infinite}
@keyframes Problem66-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem66-wrap *{animation:none !important}.Problem66-cap span:first-child{opacity:1}}
@keyframes Problem66-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem66-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem66-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem66-goal">Add one to a number stored as digits</div>
      <div className="Problem66-row"><span key="0" className="Problem66-cell" style={{ animation: 'Problem66-h0 6s linear infinite' }}>3</span><span key="1" className="Problem66-cell" style={{ animation: 'Problem66-h1 6s linear infinite' }}>7</span><span key="2" className="Problem66-cell" style={{ animation: 'Problem66-h2 6s linear infinite' }}>9</span></div>
      <div className="Problem66-cap"><span style={{ animationDelay: '0s' }}>Start at the last digit</span><span style={{ animationDelay: '3s' }}>A 9 becomes 0 and carries left</span><span style={{ animationDelay: '6s' }}>Prepend 1 if the carry reaches the front</span></div>
    </div>
  );
}
