export default function OverviewVisual() {
  return (
    <div className="Problem147-wrap" role="img" aria-label="Insertion sort on a linked list">
      <style>{`
.Problem147-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem147-goal{font-weight:600;text-align:center;max-width:520px}
.Problem147-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem147-cell,.Problem147-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem147-box{min-width:90px}
.Problem147-arrow{color:var(--text-dim)}
.Problem147-grid{display:flex;flex-direction:column;gap:4px}
.Problem147-gr{display:flex;gap:4px;justify-content:center}
.Problem147-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem147-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem147-th{color:var(--text-dim);font-weight:600}
.Problem147-td{min-width:70px;text-align:center;font-family:monospace}
.Problem147-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem147-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem147-cap 9s infinite}
@keyframes Problem147-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem147-wrap *{animation:none !important}.Problem147-cap span:first-child{opacity:1}}
@keyframes Problem147-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem147-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem147-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem147-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem147-goal">Insertion sort on a linked list</div>
      <div className="Problem147-row"><span key="0" className="Problem147-cell" style={{ animation: 'Problem147-h0 6s linear infinite' }}>4</span><span className="Problem147-arrow">→</span><span key="1" className="Problem147-cell" style={{ animation: 'Problem147-h1 6s linear infinite' }}>2</span><span className="Problem147-arrow">→</span><span key="2" className="Problem147-cell" style={{ animation: 'Problem147-h2 6s linear infinite' }}>1</span><span className="Problem147-arrow">→</span><span key="3" className="Problem147-cell" style={{ animation: 'Problem147-h3 6s linear infinite' }}>3</span></div>
      <div className="Problem147-cap"><span style={{ animationDelay: '0s' }}>Take the next node</span><span style={{ animationDelay: '3s' }}>Insert it at its sorted place</span><span style={{ animationDelay: '6s' }}>Repeat through the list</span></div>
    </div>
  );
}
