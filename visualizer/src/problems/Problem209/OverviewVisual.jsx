export default function OverviewVisual() {
  return (
    <div className="Problem209-wrap" role="img" aria-label="Shortest run whose sum reaches the target">
      <style>{`
.Problem209-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem209-goal{font-weight:600;text-align:center;max-width:520px}
.Problem209-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem209-cell,.Problem209-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem209-box{min-width:90px}
.Problem209-arrow{color:var(--text-dim)}
.Problem209-grid{display:flex;flex-direction:column;gap:4px}
.Problem209-gr{display:flex;gap:4px;justify-content:center}
.Problem209-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem209-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem209-th{color:var(--text-dim);font-weight:600}
.Problem209-td{min-width:70px;text-align:center;font-family:monospace}
.Problem209-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem209-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem209-cap 9s infinite}
@keyframes Problem209-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem209-wrap *{animation:none !important}.Problem209-cap span:first-child{opacity:1}}
@keyframes Problem209-h0{0%,0.00%{background:var(--surface2)}8.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}16.00%,100%{background:var(--surface2)}}
@keyframes Problem209-h1{0%,20.00%{background:var(--surface2)}28.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}36.00%,100%{background:var(--surface2)}}
@keyframes Problem209-h2{0%,40.00%{background:var(--surface2)}48.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}56.00%,100%{background:var(--surface2)}}
@keyframes Problem209-h3{0%,60.00%{background:var(--surface2)}68.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}76.00%,100%{background:var(--surface2)}}
@keyframes Problem209-h4{0%,80.00%{background:var(--surface2)}88.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem209-goal">Shortest run whose sum reaches the target</div>
      <div className="Problem209-row"><span key="0" className="Problem209-cell" style={{ animation: 'Problem209-h0 6s linear infinite' }}>1</span><span key="1" className="Problem209-cell" style={{ animation: 'Problem209-h1 6s linear infinite' }}>4</span><span key="2" className="Problem209-cell" style={{ animation: 'Problem209-h2 6s linear infinite' }}>4</span><span key="3" className="Problem209-cell" style={{ animation: 'Problem209-h3 6s linear infinite' }}>2</span><span key="4" className="Problem209-cell" style={{ animation: 'Problem209-h4 6s linear infinite' }}>3</span></div>
      <div className="Problem209-cap"><span style={{ animationDelay: '0s' }}>Grow the window to the right</span><span style={{ animationDelay: '3s' }}>Shrink while the sum stays high enough</span><span style={{ animationDelay: '6s' }}>Keep the shortest length</span></div>
    </div>
  );
}
