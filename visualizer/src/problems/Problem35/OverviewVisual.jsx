export default function OverviewVisual() {
  return (
    <div className="Problem35-wrap" role="img" aria-label="Index of a target, or where it would be inserted">
      <style>{`
.Problem35-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem35-goal{font-weight:600;text-align:center;max-width:520px}
.Problem35-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem35-cell,.Problem35-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem35-box{min-width:90px}
.Problem35-arrow{color:var(--text-dim)}
.Problem35-grid{display:flex;flex-direction:column;gap:4px}
.Problem35-gr{display:flex;gap:4px;justify-content:center}
.Problem35-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem35-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem35-th{color:var(--text-dim);font-weight:600}
.Problem35-td{min-width:70px;text-align:center;font-family:monospace}
.Problem35-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem35-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem35-cap 9s infinite}
@keyframes Problem35-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem35-wrap *{animation:none !important}.Problem35-cap span:first-child{opacity:1}}
@keyframes Problem35-h0{0%,0.00%{background:var(--surface2)}8.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}16.00%,100%{background:var(--surface2)}}
@keyframes Problem35-h1{0%,20.00%{background:var(--surface2)}28.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}36.00%,100%{background:var(--surface2)}}
@keyframes Problem35-h2{0%,40.00%{background:var(--surface2)}48.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}56.00%,100%{background:var(--surface2)}}
@keyframes Problem35-h3{0%,60.00%{background:var(--surface2)}68.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}76.00%,100%{background:var(--surface2)}}
@keyframes Problem35-h4{0%,80.00%{background:var(--surface2)}88.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem35-goal">Index of a target, or where it would be inserted</div>
      <div className="Problem35-row"><span key="0" className="Problem35-cell" style={{ animation: 'Problem35-h0 6s linear infinite' }}>1</span><span key="1" className="Problem35-cell" style={{ animation: 'Problem35-h1 6s linear infinite' }}>3</span><span key="2" className="Problem35-cell" style={{ animation: 'Problem35-h2 6s linear infinite' }}>5</span><span key="3" className="Problem35-cell" style={{ animation: 'Problem35-h3 6s linear infinite' }}>8</span><span key="4" className="Problem35-cell" style={{ animation: 'Problem35-h4 6s linear infinite' }}>11</span></div>
      <div className="Problem35-cap"><span style={{ animationDelay: '0s' }}>Halve the search range</span><span style={{ animationDelay: '3s' }}>Compare the middle with the target</span><span style={{ animationDelay: '6s' }}>Return the slot where it sits</span></div>
    </div>
  );
}
