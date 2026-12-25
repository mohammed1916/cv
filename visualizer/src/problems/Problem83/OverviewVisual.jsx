export default function OverviewVisual() {
  return (
    <div className="Problem83-wrap" role="img" aria-label="Remove repeated values from a sorted list">
      <style>{`
.Problem83-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem83-goal{font-weight:600;text-align:center;max-width:520px}
.Problem83-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem83-cell,.Problem83-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem83-box{min-width:90px}
.Problem83-arrow{color:var(--text-dim)}
.Problem83-grid{display:flex;flex-direction:column;gap:4px}
.Problem83-gr{display:flex;gap:4px;justify-content:center}
.Problem83-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem83-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem83-th{color:var(--text-dim);font-weight:600}
.Problem83-td{min-width:70px;text-align:center;font-family:monospace}
.Problem83-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem83-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem83-cap 9s infinite}
@keyframes Problem83-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem83-wrap *{animation:none !important}.Problem83-cap span:first-child{opacity:1}}
@keyframes Problem83-h0{0%,0.00%{background:var(--surface2)}8.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}16.00%,100%{background:var(--surface2)}}
@keyframes Problem83-h1{0%,20.00%{background:var(--surface2)}28.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}36.00%,100%{background:var(--surface2)}}
@keyframes Problem83-h2{0%,40.00%{background:var(--surface2)}48.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}56.00%,100%{background:var(--surface2)}}
@keyframes Problem83-h3{0%,60.00%{background:var(--surface2)}68.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}76.00%,100%{background:var(--surface2)}}
@keyframes Problem83-h4{0%,80.00%{background:var(--surface2)}88.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem83-goal">Remove repeated values from a sorted list</div>
      <div className="Problem83-row"><span key="0" className="Problem83-cell" style={{ animation: 'Problem83-h0 6s linear infinite' }}>4</span><span className="Problem83-arrow">→</span><span key="1" className="Problem83-cell" style={{ animation: 'Problem83-h1 6s linear infinite' }}>4</span><span className="Problem83-arrow">→</span><span key="2" className="Problem83-cell" style={{ animation: 'Problem83-h2 6s linear infinite' }}>6</span><span className="Problem83-arrow">→</span><span key="3" className="Problem83-cell" style={{ animation: 'Problem83-h3 6s linear infinite' }}>6</span><span className="Problem83-arrow">→</span><span key="4" className="Problem83-cell" style={{ animation: 'Problem83-h4 6s linear infinite' }}>8</span></div>
      <div className="Problem83-cap"><span style={{ animationDelay: '0s' }}>Compare a node with its next</span><span style={{ animationDelay: '3s' }}>Skip the duplicate link</span><span style={{ animationDelay: '6s' }}>Move on when they differ</span></div>
    </div>
  );
}
