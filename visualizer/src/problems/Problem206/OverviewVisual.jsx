export default function OverviewVisual() {
  return (
    <div className="Problem206-wrap" role="img" aria-label="Reverse a singly linked list">
      <style>{`
.Problem206-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem206-goal{font-weight:600;text-align:center;max-width:520px}
.Problem206-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem206-cell,.Problem206-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem206-box{min-width:90px}
.Problem206-arrow{color:var(--text-dim)}
.Problem206-grid{display:flex;flex-direction:column;gap:4px}
.Problem206-gr{display:flex;gap:4px;justify-content:center}
.Problem206-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem206-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem206-th{color:var(--text-dim);font-weight:600}
.Problem206-td{min-width:70px;text-align:center;font-family:monospace}
.Problem206-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem206-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem206-cap 9s infinite}
@keyframes Problem206-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem206-wrap *{animation:none !important}.Problem206-cap span:first-child{opacity:1}}
@keyframes Problem206-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem206-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem206-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem206-goal">Reverse a singly linked list</div>
      <div className="Problem206-row"><span key="0" className="Problem206-cell" style={{ animation: 'Problem206-h0 6s linear infinite' }}>12</span><span className="Problem206-arrow">→</span><span key="1" className="Problem206-cell" style={{ animation: 'Problem206-h1 6s linear infinite' }}>5</span><span className="Problem206-arrow">→</span><span key="2" className="Problem206-cell" style={{ animation: 'Problem206-h2 6s linear infinite' }}>19</span></div>
      <div className="Problem206-cap"><span style={{ animationDelay: '0s' }}>Save the next node</span><span style={{ animationDelay: '3s' }}>Point current back to previous</span><span style={{ animationDelay: '6s' }}>Move both one step</span></div>
    </div>
  );
}
