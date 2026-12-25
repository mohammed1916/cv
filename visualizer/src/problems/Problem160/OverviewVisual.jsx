export default function OverviewVisual() {
  return (
    <div className="Problem160-wrap" role="img" aria-label="Where two lists first share a node">
      <style>{`
.Problem160-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem160-goal{font-weight:600;text-align:center;max-width:520px}
.Problem160-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem160-cell,.Problem160-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem160-box{min-width:90px}
.Problem160-arrow{color:var(--text-dim)}
.Problem160-grid{display:flex;flex-direction:column;gap:4px}
.Problem160-gr{display:flex;gap:4px;justify-content:center}
.Problem160-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem160-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem160-th{color:var(--text-dim);font-weight:600}
.Problem160-td{min-width:70px;text-align:center;font-family:monospace}
.Problem160-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem160-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem160-cap 9s infinite}
@keyframes Problem160-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem160-wrap *{animation:none !important}.Problem160-cap span:first-child{opacity:1}}
@keyframes Problem160-h0{0%,0.00%{background:var(--surface2)}8.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}16.00%,100%{background:var(--surface2)}}
@keyframes Problem160-h1{0%,20.00%{background:var(--surface2)}28.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}36.00%,100%{background:var(--surface2)}}
@keyframes Problem160-h2{0%,40.00%{background:var(--surface2)}48.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}56.00%,100%{background:var(--surface2)}}
@keyframes Problem160-h3{0%,60.00%{background:var(--surface2)}68.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}76.00%,100%{background:var(--surface2)}}
@keyframes Problem160-h4{0%,80.00%{background:var(--surface2)}88.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem160-goal">Where two lists first share a node</div>
      <div className="Problem160-row"><span key="0" className="Problem160-cell" style={{ animation: 'Problem160-h0 6s linear infinite' }}>a1</span><span className="Problem160-arrow">→</span><span key="1" className="Problem160-cell" style={{ animation: 'Problem160-h1 6s linear infinite' }}>a2</span><span className="Problem160-arrow">→</span><span key="2" className="Problem160-cell" style={{ animation: 'Problem160-h2 6s linear infinite' }}>c1</span><span className="Problem160-arrow">→</span><span key="3" className="Problem160-cell" style={{ animation: 'Problem160-h3 6s linear infinite' }}>c2</span><span className="Problem160-arrow">→</span><span key="4" className="Problem160-cell" style={{ animation: 'Problem160-h4 6s linear infinite' }}>c3</span></div>
      <div className="Problem160-cap"><span style={{ animationDelay: '0s' }}>Walk both lists to their ends</span><span style={{ animationDelay: '3s' }}>Start the longer list first</span><span style={{ animationDelay: '6s' }}>Meet at the first shared node</span></div>
    </div>
  );
}
