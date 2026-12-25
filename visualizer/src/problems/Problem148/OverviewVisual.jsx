export default function OverviewVisual() {
  return (
    <div className="Problem148-wrap" role="img" aria-label="Sort a linked list in ascending order">
      <style>{`
.Problem148-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem148-goal{font-weight:600;text-align:center;max-width:520px}
.Problem148-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem148-cell,.Problem148-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem148-box{min-width:90px}
.Problem148-arrow{color:var(--text-dim)}
.Problem148-grid{display:flex;flex-direction:column;gap:4px}
.Problem148-gr{display:flex;gap:4px;justify-content:center}
.Problem148-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem148-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem148-th{color:var(--text-dim);font-weight:600}
.Problem148-td{min-width:70px;text-align:center;font-family:monospace}
.Problem148-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem148-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem148-cap 9s infinite}
@keyframes Problem148-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem148-wrap *{animation:none !important}.Problem148-cap span:first-child{opacity:1}}
@keyframes Problem148-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem148-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem148-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem148-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem148-goal">Sort a linked list in ascending order</div>
      <div className="Problem148-row"><span key="0" className="Problem148-cell" style={{ animation: 'Problem148-h0 6s linear infinite' }}>4</span><span className="Problem148-arrow">→</span><span key="1" className="Problem148-cell" style={{ animation: 'Problem148-h1 6s linear infinite' }}>2</span><span className="Problem148-arrow">→</span><span key="2" className="Problem148-cell" style={{ animation: 'Problem148-h2 6s linear infinite' }}>1</span><span className="Problem148-arrow">→</span><span key="3" className="Problem148-cell" style={{ animation: 'Problem148-h3 6s linear infinite' }}>3</span></div>
      <div className="Problem148-cap"><span style={{ animationDelay: '0s' }}>Split the list into halves</span><span style={{ animationDelay: '3s' }}>Sort each half</span><span style={{ animationDelay: '6s' }}>Merge the sorted halves</span></div>
    </div>
  );
}
