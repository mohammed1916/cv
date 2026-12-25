export default function OverviewVisual() {
  return (
    <div className="Problem30-wrap" role="img" aria-label="Start positions where all words appear back to back">
      <style>{`
.Problem30-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem30-goal{font-weight:600;text-align:center;max-width:520px}
.Problem30-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem30-cell,.Problem30-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem30-box{min-width:90px}
.Problem30-arrow{color:var(--text-dim)}
.Problem30-grid{display:flex;flex-direction:column;gap:4px}
.Problem30-gr{display:flex;gap:4px;justify-content:center}
.Problem30-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem30-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem30-th{color:var(--text-dim);font-weight:600}
.Problem30-td{min-width:70px;text-align:center;font-family:monospace}
.Problem30-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem30-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem30-cap 9s infinite}
@keyframes Problem30-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem30-wrap *{animation:none !important}.Problem30-cap span:first-child{opacity:1}}
@keyframes Problem30-h0{0%,0.00%{background:var(--surface2)}5.71%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}11.43%,100%{background:var(--surface2)}}
@keyframes Problem30-h1{0%,14.29%{background:var(--surface2)}20.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}25.71%,100%{background:var(--surface2)}}
@keyframes Problem30-h2{0%,28.57%{background:var(--surface2)}34.29%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}40.00%,100%{background:var(--surface2)}}
@keyframes Problem30-h3{0%,42.86%{background:var(--surface2)}48.57%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}54.29%,100%{background:var(--surface2)}}
@keyframes Problem30-h4{0%,57.14%{background:var(--surface2)}62.86%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}68.57%,100%{background:var(--surface2)}}
@keyframes Problem30-h5{0%,71.43%{background:var(--surface2)}77.14%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}82.86%,100%{background:var(--surface2)}}
@keyframes Problem30-h6{0%,85.71%{background:var(--surface2)}91.43%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}97.14%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem30-goal">Start positions where all words appear back to back</div>
      <div className="Problem30-row"><span key="0" className="Problem30-cell" style={{ animation: 'Problem30-h0 6s linear infinite' }}>c</span><span key="1" className="Problem30-cell" style={{ animation: 'Problem30-h1 6s linear infinite' }}>a</span><span key="2" className="Problem30-cell" style={{ animation: 'Problem30-h2 6s linear infinite' }}>b</span><span key="3" className="Problem30-cell" style={{ animation: 'Problem30-h3 6s linear infinite' }}>x</span><span key="4" className="Problem30-cell" style={{ animation: 'Problem30-h4 6s linear infinite' }}>b</span><span key="5" className="Problem30-cell" style={{ animation: 'Problem30-h5 6s linear infinite' }}>x</span><span key="6" className="Problem30-cell" style={{ animation: 'Problem30-h6 6s linear infinite' }}>a</span></div>
      <div className="Problem30-cap"><span style={{ animationDelay: '0s' }}>Slide a window in word-length steps</span><span style={{ animationDelay: '3s' }}>Count each word seen in the window</span><span style={{ animationDelay: '6s' }}>Keep starts where all counts match</span></div>
    </div>
  );
}
