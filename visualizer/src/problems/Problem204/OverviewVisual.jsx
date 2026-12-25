export default function OverviewVisual() {
  return (
    <div className="Problem204-wrap" role="img" aria-label="Count primes below n with a sieve">
      <style>{`
.Problem204-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem204-goal{font-weight:600;text-align:center;max-width:520px}
.Problem204-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem204-cell,.Problem204-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem204-box{min-width:90px}
.Problem204-arrow{color:var(--text-dim)}
.Problem204-grid{display:flex;flex-direction:column;gap:4px}
.Problem204-gr{display:flex;gap:4px;justify-content:center}
.Problem204-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem204-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem204-th{color:var(--text-dim);font-weight:600}
.Problem204-td{min-width:70px;text-align:center;font-family:monospace}
.Problem204-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem204-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem204-cap 9s infinite}
@keyframes Problem204-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem204-wrap *{animation:none !important}.Problem204-cap span:first-child{opacity:1}}
@keyframes Problem204-h0{0%,0.00%{background:var(--surface2)}4.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}8.00%,100%{background:var(--surface2)}}
@keyframes Problem204-h1{0%,10.00%{background:var(--surface2)}14.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}18.00%,100%{background:var(--surface2)}}
@keyframes Problem204-h2{0%,20.00%{background:var(--surface2)}24.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}28.00%,100%{background:var(--surface2)}}
@keyframes Problem204-h3{0%,30.00%{background:var(--surface2)}34.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}38.00%,100%{background:var(--surface2)}}
@keyframes Problem204-h4{0%,40.00%{background:var(--surface2)}44.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}48.00%,100%{background:var(--surface2)}}
@keyframes Problem204-h5{0%,50.00%{background:var(--surface2)}54.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}58.00%,100%{background:var(--surface2)}}
@keyframes Problem204-h6{0%,60.00%{background:var(--surface2)}64.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}68.00%,100%{background:var(--surface2)}}
@keyframes Problem204-h7{0%,70.00%{background:var(--surface2)}74.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}78.00%,100%{background:var(--surface2)}}
@keyframes Problem204-h8{0%,80.00%{background:var(--surface2)}84.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}88.00%,100%{background:var(--surface2)}}
@keyframes Problem204-h9{0%,90.00%{background:var(--surface2)}94.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}98.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem204-goal">Count primes below n with a sieve</div>
      <div className="Problem204-row"><span key="0" className="Problem204-cell" style={{ animation: 'Problem204-h0 6s linear infinite' }}>2</span><span key="1" className="Problem204-cell" style={{ animation: 'Problem204-h1 6s linear infinite' }}>3</span><span key="2" className="Problem204-cell" style={{ animation: 'Problem204-h2 6s linear infinite' }}>4</span><span key="3" className="Problem204-cell" style={{ animation: 'Problem204-h3 6s linear infinite' }}>5</span><span key="4" className="Problem204-cell" style={{ animation: 'Problem204-h4 6s linear infinite' }}>6</span><span key="5" className="Problem204-cell" style={{ animation: 'Problem204-h5 6s linear infinite' }}>7</span><span key="6" className="Problem204-cell" style={{ animation: 'Problem204-h6 6s linear infinite' }}>8</span><span key="7" className="Problem204-cell" style={{ animation: 'Problem204-h7 6s linear infinite' }}>9</span><span key="8" className="Problem204-cell" style={{ animation: 'Problem204-h8 6s linear infinite' }}>10</span><span key="9" className="Problem204-cell" style={{ animation: 'Problem204-h9 6s linear infinite' }}>11</span></div>
      <div className="Problem204-cap"><span style={{ animationDelay: '0s' }}>Start from 2</span><span style={{ animationDelay: '3s' }}>Cross out multiples</span><span style={{ animationDelay: '6s' }}>Count what survives</span></div>
    </div>
  );
}
