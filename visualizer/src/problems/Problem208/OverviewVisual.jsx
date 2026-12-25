export default function OverviewVisual() {
  return (
    <div className="Problem208-wrap" role="img" aria-label="Prefix tree: insert words and check prefixes">
      <style>{`
.Problem208-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem208-goal{font-weight:600;text-align:center;max-width:520px}
.Problem208-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem208-cell,.Problem208-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem208-box{min-width:90px}
.Problem208-arrow{color:var(--text-dim)}
.Problem208-grid{display:flex;flex-direction:column;gap:4px}
.Problem208-gr{display:flex;gap:4px;justify-content:center}
.Problem208-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem208-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem208-th{color:var(--text-dim);font-weight:600}
.Problem208-td{min-width:70px;text-align:center;font-family:monospace}
.Problem208-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem208-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem208-cap 9s infinite}
@keyframes Problem208-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem208-wrap *{animation:none !important}.Problem208-cap span:first-child{opacity:1}}
@keyframes Problem208-h0{0%,0.00%{background:var(--surface2)}8.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}16.00%,100%{background:var(--surface2)}}
@keyframes Problem208-h1{0%,20.00%{background:var(--surface2)}28.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}36.00%,100%{background:var(--surface2)}}
@keyframes Problem208-h2{0%,40.00%{background:var(--surface2)}48.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}56.00%,100%{background:var(--surface2)}}
@keyframes Problem208-h3{0%,60.00%{background:var(--surface2)}68.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}76.00%,100%{background:var(--surface2)}}
@keyframes Problem208-h4{0%,80.00%{background:var(--surface2)}88.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem208-goal">Prefix tree: insert words and check prefixes</div>
      <div className="Problem208-row"><span key="0" className="Problem208-cell" style={{ animation: 'Problem208-h0 6s linear infinite' }}>a</span><span className="Problem208-arrow">→</span><span key="1" className="Problem208-cell" style={{ animation: 'Problem208-h1 6s linear infinite' }}>p</span><span className="Problem208-arrow">→</span><span key="2" className="Problem208-cell" style={{ animation: 'Problem208-h2 6s linear infinite' }}>p</span><span className="Problem208-arrow">→</span><span key="3" className="Problem208-cell" style={{ animation: 'Problem208-h3 6s linear infinite' }}>l</span><span className="Problem208-arrow">→</span><span key="4" className="Problem208-cell" style={{ animation: 'Problem208-h4 6s linear infinite' }}>e</span></div>
      <div className="Problem208-cap"><span style={{ animationDelay: '0s' }}>Walk letters, creating nodes</span><span style={{ animationDelay: '3s' }}>Mark the end of a full word</span><span style={{ animationDelay: '6s' }}>Prefix search ignores the end mark</span></div>
    </div>
  );
}
