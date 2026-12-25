export default function OverviewVisual() {
  return (
    <div className="Problem128-wrap" role="img" aria-label="Longest run of consecutive integers">
      <style>{`
.Problem128-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem128-goal{font-weight:600;text-align:center;max-width:520px}
.Problem128-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem128-cell,.Problem128-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem128-box{min-width:90px}
.Problem128-arrow{color:var(--text-dim)}
.Problem128-grid{display:flex;flex-direction:column;gap:4px}
.Problem128-gr{display:flex;gap:4px;justify-content:center}
.Problem128-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem128-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem128-th{color:var(--text-dim);font-weight:600}
.Problem128-td{min-width:70px;text-align:center;font-family:monospace}
.Problem128-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem128-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem128-cap 9s infinite}
@keyframes Problem128-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem128-wrap *{animation:none !important}.Problem128-cap span:first-child{opacity:1}}
@keyframes Problem128-h0{0%,0.00%{background:var(--surface2)}5.71%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}11.43%,100%{background:var(--surface2)}}
@keyframes Problem128-h1{0%,14.29%{background:var(--surface2)}20.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}25.71%,100%{background:var(--surface2)}}
@keyframes Problem128-h2{0%,28.57%{background:var(--surface2)}34.29%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}40.00%,100%{background:var(--surface2)}}
@keyframes Problem128-h3{0%,42.86%{background:var(--surface2)}48.57%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}54.29%,100%{background:var(--surface2)}}
@keyframes Problem128-h4{0%,57.14%{background:var(--surface2)}62.86%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}68.57%,100%{background:var(--surface2)}}
@keyframes Problem128-h5{0%,71.43%{background:var(--surface2)}77.14%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}82.86%,100%{background:var(--surface2)}}
@keyframes Problem128-h6{0%,85.71%{background:var(--surface2)}91.43%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}97.14%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem128-goal">Longest run of consecutive integers</div>
      <div className="Problem128-row"><span key="0" className="Problem128-cell" style={{ animation: 'Problem128-h0 6s linear infinite' }}>9</span><span key="1" className="Problem128-cell" style={{ animation: 'Problem128-h1 6s linear infinite' }}>1</span><span key="2" className="Problem128-cell" style={{ animation: 'Problem128-h2 6s linear infinite' }}>4</span><span key="3" className="Problem128-cell" style={{ animation: 'Problem128-h3 6s linear infinite' }}>7</span><span key="4" className="Problem128-cell" style={{ animation: 'Problem128-h4 6s linear infinite' }}>3</span><span key="5" className="Problem128-cell" style={{ animation: 'Problem128-h5 6s linear infinite' }}>2</span><span key="6" className="Problem128-cell" style={{ animation: 'Problem128-h6 6s linear infinite' }}>6</span></div>
      <div className="Problem128-cap"><span style={{ animationDelay: '0s' }}>Start only at values with no smaller neighbour</span><span style={{ animationDelay: '3s' }}>Count upward through the set</span><span style={{ animationDelay: '6s' }}>Keep the longest run</span></div>
    </div>
  );
}
