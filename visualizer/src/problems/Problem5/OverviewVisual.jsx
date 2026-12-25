export default function OverviewVisual() {
  return (
    <div className="Problem5-wrap" role="img" aria-label="Longest palindrome inside a string">
      <style>{`
.Problem5-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem5-goal{font-weight:600;text-align:center;max-width:520px}
.Problem5-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem5-cell,.Problem5-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem5-box{min-width:90px}
.Problem5-arrow{color:var(--text-dim)}
.Problem5-grid{display:flex;flex-direction:column;gap:4px}
.Problem5-gr{display:flex;gap:4px;justify-content:center}
.Problem5-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem5-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem5-th{color:var(--text-dim);font-weight:600}
.Problem5-td{min-width:70px;text-align:center;font-family:monospace}
.Problem5-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem5-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem5-cap 9s infinite}
@keyframes Problem5-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem5-wrap *{animation:none !important}.Problem5-cap span:first-child{opacity:1}}
@keyframes Problem5-h0{0%,0.00%{background:var(--surface2)}6.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}13.33%,100%{background:var(--surface2)}}
@keyframes Problem5-h1{0%,16.67%{background:var(--surface2)}23.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}30.00%,100%{background:var(--surface2)}}
@keyframes Problem5-h2{0%,33.33%{background:var(--surface2)}40.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}46.67%,100%{background:var(--surface2)}}
@keyframes Problem5-h3{0%,50.00%{background:var(--surface2)}56.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}63.33%,100%{background:var(--surface2)}}
@keyframes Problem5-h4{0%,66.67%{background:var(--surface2)}73.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}80.00%,100%{background:var(--surface2)}}
@keyframes Problem5-h5{0%,83.33%{background:var(--surface2)}90.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.67%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem5-goal">Longest palindrome inside a string</div>
      <div className="Problem5-row"><span key="0" className="Problem5-cell" style={{ animation: 'Problem5-h0 6s linear infinite' }}>q</span><span key="1" className="Problem5-cell" style={{ animation: 'Problem5-h1 6s linear infinite' }}>b</span><span key="2" className="Problem5-cell" style={{ animation: 'Problem5-h2 6s linear infinite' }}>a</span><span key="3" className="Problem5-cell" style={{ animation: 'Problem5-h3 6s linear infinite' }}>a</span><span key="4" className="Problem5-cell" style={{ animation: 'Problem5-h4 6s linear infinite' }}>b</span><span key="5" className="Problem5-cell" style={{ animation: 'Problem5-h5 6s linear infinite' }}>z</span></div>
      <div className="Problem5-cap"><span style={{ animationDelay: '0s' }}>Pick a centre</span><span style={{ animationDelay: '3s' }}>Expand while both ends match</span><span style={{ animationDelay: '6s' }}>Keep the longest span</span></div>
    </div>
  );
}
