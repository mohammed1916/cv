export default function OverviewVisual() {
  return (
    <div className="Problem167-wrap" role="img" aria-label="Two sorted values that sum to the target">
      <style>{`
.Problem167-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem167-goal{font-weight:600;text-align:center;max-width:520px}
.Problem167-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem167-cell,.Problem167-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem167-box{min-width:90px}
.Problem167-arrow{color:var(--text-dim)}
.Problem167-grid{display:flex;flex-direction:column;gap:4px}
.Problem167-gr{display:flex;gap:4px;justify-content:center}
.Problem167-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem167-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem167-th{color:var(--text-dim);font-weight:600}
.Problem167-td{min-width:70px;text-align:center;font-family:monospace}
.Problem167-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem167-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem167-cap 9s infinite}
@keyframes Problem167-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem167-wrap *{animation:none !important}.Problem167-cap span:first-child{opacity:1}}
@keyframes Problem167-h0{0%,0.00%{background:var(--surface2)}8.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}16.00%,100%{background:var(--surface2)}}
@keyframes Problem167-h1{0%,20.00%{background:var(--surface2)}28.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}36.00%,100%{background:var(--surface2)}}
@keyframes Problem167-h2{0%,40.00%{background:var(--surface2)}48.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}56.00%,100%{background:var(--surface2)}}
@keyframes Problem167-h3{0%,60.00%{background:var(--surface2)}68.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}76.00%,100%{background:var(--surface2)}}
@keyframes Problem167-h4{0%,80.00%{background:var(--surface2)}88.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem167-goal">Two sorted values that sum to the target</div>
      <div className="Problem167-row"><span key="0" className="Problem167-cell" style={{ animation: 'Problem167-h0 6s linear infinite' }}>1</span><span key="1" className="Problem167-cell" style={{ animation: 'Problem167-h1 6s linear infinite' }}>3</span><span key="2" className="Problem167-cell" style={{ animation: 'Problem167-h2 6s linear infinite' }}>4</span><span key="3" className="Problem167-cell" style={{ animation: 'Problem167-h3 6s linear infinite' }}>6</span><span key="4" className="Problem167-cell" style={{ animation: 'Problem167-h4 6s linear infinite' }}>9</span></div>
      <div className="Problem167-cap"><span style={{ animationDelay: '0s' }}>Left pointer at start, right at end</span><span style={{ animationDelay: '3s' }}>Sum too big: move right in</span><span style={{ animationDelay: '6s' }}>Sum too small: move left out</span></div>
    </div>
  );
}
