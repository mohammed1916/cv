export default function OverviewVisual() {
  return (
    <div className="Problem179-wrap" role="img" aria-label="Largest number from concatenated values">
      <style>{`
.Problem179-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem179-goal{font-weight:600;text-align:center;max-width:520px}
.Problem179-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem179-cell,.Problem179-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem179-box{min-width:90px}
.Problem179-arrow{color:var(--text-dim)}
.Problem179-grid{display:flex;flex-direction:column;gap:4px}
.Problem179-gr{display:flex;gap:4px;justify-content:center}
.Problem179-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem179-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem179-th{color:var(--text-dim);font-weight:600}
.Problem179-td{min-width:70px;text-align:center;font-family:monospace}
.Problem179-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem179-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem179-cap 9s infinite}
@keyframes Problem179-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem179-wrap *{animation:none !important}.Problem179-cap span:first-child{opacity:1}}
@keyframes Problem179-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem179-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem179-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem179-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem179-goal">Largest number from concatenated values</div>
      <div className="Problem179-row"><span key="0" className="Problem179-cell" style={{ animation: 'Problem179-h0 6s linear infinite' }}>4</span><span key="1" className="Problem179-cell" style={{ animation: 'Problem179-h1 6s linear infinite' }}>40</span><span key="2" className="Problem179-cell" style={{ animation: 'Problem179-h2 6s linear infinite' }}>8</span><span key="3" className="Problem179-cell" style={{ animation: 'Problem179-h3 6s linear infinite' }}>6</span></div>
      <div className="Problem179-cap"><span style={{ animationDelay: '0s' }}>Compare a+b against b+a</span><span style={{ animationDelay: '3s' }}>Sort using that rule</span><span style={{ animationDelay: '6s' }}>Join in that order</span></div>
    </div>
  );
}
