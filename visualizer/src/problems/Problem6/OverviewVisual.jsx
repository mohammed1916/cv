export default function OverviewVisual() {
  return (
    <div className="Problem6-wrap" role="img" aria-label="Write letters in a zigzag, then read row by row">
      <style>{`
.Problem6-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem6-goal{font-weight:600;text-align:center;max-width:520px}
.Problem6-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem6-cell,.Problem6-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem6-box{min-width:90px}
.Problem6-arrow{color:var(--text-dim)}
.Problem6-grid{display:flex;flex-direction:column;gap:4px}
.Problem6-gr{display:flex;gap:4px;justify-content:center}
.Problem6-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem6-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem6-th{color:var(--text-dim);font-weight:600}
.Problem6-td{min-width:70px;text-align:center;font-family:monospace}
.Problem6-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem6-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem6-cap 9s infinite}
@keyframes Problem6-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem6-wrap *{animation:none !important}.Problem6-cap span:first-child{opacity:1}}
@keyframes Problem6-h0{0%,0.00%{background:var(--surface2)}3.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}6.67%,100%{background:var(--surface2)}}
@keyframes Problem6-h1{0%,8.33%{background:var(--surface2)}11.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}15.00%,100%{background:var(--surface2)}}
@keyframes Problem6-h2{0%,16.67%{background:var(--surface2)}20.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}23.33%,100%{background:var(--surface2)}}
@keyframes Problem6-h3{0%,25.00%{background:var(--surface2)}28.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}31.67%,100%{background:var(--surface2)}}
@keyframes Problem6-h4{0%,33.33%{background:var(--surface2)}36.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}40.00%,100%{background:var(--surface2)}}
@keyframes Problem6-h5{0%,41.67%{background:var(--surface2)}45.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}48.33%,100%{background:var(--surface2)}}
@keyframes Problem6-h6{0%,50.00%{background:var(--surface2)}53.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}56.67%,100%{background:var(--surface2)}}
@keyframes Problem6-h7{0%,58.33%{background:var(--surface2)}61.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}65.00%,100%{background:var(--surface2)}}
@keyframes Problem6-h8{0%,66.67%{background:var(--surface2)}70.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}73.33%,100%{background:var(--surface2)}}
@keyframes Problem6-h9{0%,75.00%{background:var(--surface2)}78.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}81.67%,100%{background:var(--surface2)}}
@keyframes Problem6-h10{0%,83.33%{background:var(--surface2)}86.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}90.00%,100%{background:var(--surface2)}}
@keyframes Problem6-h11{0%,91.67%{background:var(--surface2)}95.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}98.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem6-goal">Write letters in a zigzag, then read row by row</div>
      <div className="Problem6-grid"><div key="0" className="Problem6-gr"><span key="0" className="Problem6-cell" style={{ animation: 'Problem6-h0 6s linear infinite' }}>a</span><span key="1" className="Problem6-cell" style={{ animation: 'Problem6-h1 6s linear infinite' }}> </span><span key="2" className="Problem6-cell" style={{ animation: 'Problem6-h2 6s linear infinite' }}> </span><span key="3" className="Problem6-cell" style={{ animation: 'Problem6-h3 6s linear infinite' }}>e</span></div><div key="1" className="Problem6-gr"><span key="4" className="Problem6-cell" style={{ animation: 'Problem6-h4 6s linear infinite' }}> </span><span key="5" className="Problem6-cell" style={{ animation: 'Problem6-h5 6s linear infinite' }}>b</span><span key="6" className="Problem6-cell" style={{ animation: 'Problem6-h6 6s linear infinite' }}>d</span><span key="7" className="Problem6-cell" style={{ animation: 'Problem6-h7 6s linear infinite' }}> </span></div><div key="2" className="Problem6-gr"><span key="8" className="Problem6-cell" style={{ animation: 'Problem6-h8 6s linear infinite' }}> </span><span key="9" className="Problem6-cell" style={{ animation: 'Problem6-h9 6s linear infinite' }}>c</span><span key="10" className="Problem6-cell" style={{ animation: 'Problem6-h10 6s linear infinite' }}> </span><span key="11" className="Problem6-cell" style={{ animation: 'Problem6-h11 6s linear infinite' }}>f</span></div></div>
      <div className="Problem6-cap"><span style={{ animationDelay: '0s' }}>Move down one row per letter</span><span style={{ animationDelay: '3s' }}>Bounce at the top and bottom rows</span><span style={{ animationDelay: '6s' }}>Read each row from left to right</span></div>
    </div>
  );
}
