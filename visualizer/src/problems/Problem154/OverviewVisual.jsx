export default function OverviewVisual() {
  return (
    <div className="Problem154-wrap" role="img" aria-label="Rotated sorted array with duplicates: smallest value">
      <style>{`
.Problem154-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem154-goal{font-weight:600;text-align:center;max-width:520px}
.Problem154-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem154-cell,.Problem154-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem154-box{min-width:90px}
.Problem154-arrow{color:var(--text-dim)}
.Problem154-grid{display:flex;flex-direction:column;gap:4px}
.Problem154-gr{display:flex;gap:4px;justify-content:center}
.Problem154-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem154-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem154-th{color:var(--text-dim);font-weight:600}
.Problem154-td{min-width:70px;text-align:center;font-family:monospace}
.Problem154-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem154-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem154-cap 9s infinite}
@keyframes Problem154-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem154-wrap *{animation:none !important}.Problem154-cap span:first-child{opacity:1}}
@keyframes Problem154-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem154-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem154-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem154-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem154-goal">Rotated sorted array with duplicates: smallest value</div>
      <div className="Problem154-row"><span key="0" className="Problem154-cell" style={{ animation: 'Problem154-h0 6s linear infinite' }}>3</span><span key="1" className="Problem154-cell" style={{ animation: 'Problem154-h1 6s linear infinite' }}>3</span><span key="2" className="Problem154-cell" style={{ animation: 'Problem154-h2 6s linear infinite' }}>1</span><span key="3" className="Problem154-cell" style={{ animation: 'Problem154-h3 6s linear infinite' }}>3</span></div>
      <div className="Problem154-cap"><span style={{ animationDelay: '0s' }}>Compare the middle with the right end</span><span style={{ animationDelay: '3s' }}>Shrink right when they are equal</span><span style={{ animationDelay: '6s' }}>Duplicates may force one step</span></div>
    </div>
  );
}
