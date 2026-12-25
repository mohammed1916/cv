export default function OverviewVisual() {
  return (
    <div className="Problem76-wrap" role="img" aria-label="Shortest window holding every needed letter">
      <style>{`
.Problem76-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem76-goal{font-weight:600;text-align:center;max-width:520px}
.Problem76-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem76-cell,.Problem76-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem76-box{min-width:90px}
.Problem76-arrow{color:var(--text-dim)}
.Problem76-grid{display:flex;flex-direction:column;gap:4px}
.Problem76-gr{display:flex;gap:4px;justify-content:center}
.Problem76-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem76-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem76-th{color:var(--text-dim);font-weight:600}
.Problem76-td{min-width:70px;text-align:center;font-family:monospace}
.Problem76-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem76-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem76-cap 9s infinite}
@keyframes Problem76-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem76-wrap *{animation:none !important}.Problem76-cap span:first-child{opacity:1}}
@keyframes Problem76-h0{0%,0.00%{background:var(--surface2)}5.71%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}11.43%,100%{background:var(--surface2)}}
@keyframes Problem76-h1{0%,14.29%{background:var(--surface2)}20.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}25.71%,100%{background:var(--surface2)}}
@keyframes Problem76-h2{0%,28.57%{background:var(--surface2)}34.29%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}40.00%,100%{background:var(--surface2)}}
@keyframes Problem76-h3{0%,42.86%{background:var(--surface2)}48.57%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}54.29%,100%{background:var(--surface2)}}
@keyframes Problem76-h4{0%,57.14%{background:var(--surface2)}62.86%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}68.57%,100%{background:var(--surface2)}}
@keyframes Problem76-h5{0%,71.43%{background:var(--surface2)}77.14%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}82.86%,100%{background:var(--surface2)}}
@keyframes Problem76-h6{0%,85.71%{background:var(--surface2)}91.43%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}97.14%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem76-goal">Shortest window holding every needed letter</div>
      <div className="Problem76-row"><span key="0" className="Problem76-cell" style={{ animation: 'Problem76-h0 6s linear infinite' }}>q</span><span key="1" className="Problem76-cell" style={{ animation: 'Problem76-h1 6s linear infinite' }}>x</span><span key="2" className="Problem76-cell" style={{ animation: 'Problem76-h2 6s linear infinite' }}>a</span><span key="3" className="Problem76-cell" style={{ animation: 'Problem76-h3 6s linear infinite' }}>y</span><span key="4" className="Problem76-cell" style={{ animation: 'Problem76-h4 6s linear infinite' }}>b</span><span key="5" className="Problem76-cell" style={{ animation: 'Problem76-h5 6s linear infinite' }}>z</span><span key="6" className="Problem76-cell" style={{ animation: 'Problem76-h6 6s linear infinite' }}>c</span></div>
      <div className="Problem76-cap"><span style={{ animationDelay: '0s' }}>Grow until every letter is covered</span><span style={{ animationDelay: '3s' }}>Shrink while still covered</span><span style={{ animationDelay: '6s' }}>Keep the shortest window</span></div>
    </div>
  );
}
