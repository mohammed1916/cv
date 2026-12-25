export default function OverviewVisual() {
  return (
    <div className="Problem20-wrap" role="img" aria-label="Brackets close in the right order, checked with a stack">
      <style>{`
.Problem20-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem20-goal{font-weight:600;text-align:center;max-width:520px}
.Problem20-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem20-cell,.Problem20-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem20-box{min-width:90px}
.Problem20-arrow{color:var(--text-dim)}
.Problem20-grid{display:flex;flex-direction:column;gap:4px}
.Problem20-gr{display:flex;gap:4px;justify-content:center}
.Problem20-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem20-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem20-th{color:var(--text-dim);font-weight:600}
.Problem20-td{min-width:70px;text-align:center;font-family:monospace}
.Problem20-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem20-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem20-cap 9s infinite}
@keyframes Problem20-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem20-wrap *{animation:none !important}.Problem20-cap span:first-child{opacity:1}}
@keyframes Problem20-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem20-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem20-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem20-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem20-goal">Brackets close in the right order, checked with a stack</div>
      <div className="Problem20-row"><span key="0" className="Problem20-cell" style={{ animation: 'Problem20-h0 6s linear infinite' }}>&#123;</span><span key="1" className="Problem20-cell" style={{ animation: 'Problem20-h1 6s linear infinite' }}>(</span><span key="2" className="Problem20-cell" style={{ animation: 'Problem20-h2 6s linear infinite' }}>&#125;</span><span key="3" className="Problem20-cell" style={{ animation: 'Problem20-h3 6s linear infinite' }}>)</span></div>
      <div className="Problem20-cap"><span style={{ animationDelay: '0s' }}>Push each opener</span><span style={{ animationDelay: '3s' }}>On a closer, pop and compare</span><span style={{ animationDelay: '6s' }}>Stack must be empty at the end</span></div>
    </div>
  );
}
