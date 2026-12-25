export default function OverviewVisual() {
  return (
    <div className="Problem51-wrap" role="img" aria-label="Place n queens with no shared row, column or diagonal">
      <style>{`
.Problem51-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem51-goal{font-weight:600;text-align:center;max-width:520px}
.Problem51-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem51-cell,.Problem51-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem51-box{min-width:90px}
.Problem51-arrow{color:var(--text-dim)}
.Problem51-grid{display:flex;flex-direction:column;gap:4px}
.Problem51-gr{display:flex;gap:4px;justify-content:center}
.Problem51-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem51-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem51-th{color:var(--text-dim);font-weight:600}
.Problem51-td{min-width:70px;text-align:center;font-family:monospace}
.Problem51-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem51-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem51-cap 9s infinite}
@keyframes Problem51-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem51-wrap *{animation:none !important}.Problem51-cap span:first-child{opacity:1}}
@keyframes Problem51-h0{0%,0.00%{background:var(--surface2)}1.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}3.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h1{0%,4.00%{background:var(--surface2)}5.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}7.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h2{0%,8.00%{background:var(--surface2)}9.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}11.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h3{0%,12.00%{background:var(--surface2)}13.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}15.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h4{0%,16.00%{background:var(--surface2)}17.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}19.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h5{0%,20.00%{background:var(--surface2)}21.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}23.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h6{0%,24.00%{background:var(--surface2)}25.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}27.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h7{0%,28.00%{background:var(--surface2)}29.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}31.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h8{0%,32.00%{background:var(--surface2)}33.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}35.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h9{0%,36.00%{background:var(--surface2)}37.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}39.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h10{0%,40.00%{background:var(--surface2)}41.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}43.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h11{0%,44.00%{background:var(--surface2)}45.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}47.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h12{0%,48.00%{background:var(--surface2)}49.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}51.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h13{0%,52.00%{background:var(--surface2)}53.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}55.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h14{0%,56.00%{background:var(--surface2)}57.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}59.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h15{0%,60.00%{background:var(--surface2)}61.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}63.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h16{0%,64.00%{background:var(--surface2)}65.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}67.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h17{0%,68.00%{background:var(--surface2)}69.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}71.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h18{0%,72.00%{background:var(--surface2)}73.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}75.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h19{0%,76.00%{background:var(--surface2)}77.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}79.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h20{0%,80.00%{background:var(--surface2)}81.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}83.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h21{0%,84.00%{background:var(--surface2)}85.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}87.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h22{0%,88.00%{background:var(--surface2)}89.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}91.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h23{0%,92.00%{background:var(--surface2)}93.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.20%,100%{background:var(--surface2)}}
@keyframes Problem51-h24{0%,96.00%{background:var(--surface2)}97.60%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}99.20%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem51-goal">Place n queens with no shared row, column or diagonal</div>
      <div className="Problem51-grid"><div key="0" className="Problem51-gr"><span key="0" className="Problem51-cell" style={{ animation: 'Problem51-h0 6s linear infinite' }}>Q</span><span key="1" className="Problem51-cell" style={{ animation: 'Problem51-h1 6s linear infinite' }}>.</span><span key="2" className="Problem51-cell" style={{ animation: 'Problem51-h2 6s linear infinite' }}>.</span><span key="3" className="Problem51-cell" style={{ animation: 'Problem51-h3 6s linear infinite' }}>.</span><span key="4" className="Problem51-cell" style={{ animation: 'Problem51-h4 6s linear infinite' }}>.</span></div><div key="1" className="Problem51-gr"><span key="5" className="Problem51-cell" style={{ animation: 'Problem51-h5 6s linear infinite' }}>.</span><span key="6" className="Problem51-cell" style={{ animation: 'Problem51-h6 6s linear infinite' }}>.</span><span key="7" className="Problem51-cell" style={{ animation: 'Problem51-h7 6s linear infinite' }}>.</span><span key="8" className="Problem51-cell" style={{ animation: 'Problem51-h8 6s linear infinite' }}>Q</span><span key="9" className="Problem51-cell" style={{ animation: 'Problem51-h9 6s linear infinite' }}>.</span></div><div key="2" className="Problem51-gr"><span key="10" className="Problem51-cell" style={{ animation: 'Problem51-h10 6s linear infinite' }}>.</span><span key="11" className="Problem51-cell" style={{ animation: 'Problem51-h11 6s linear infinite' }}>Q</span><span key="12" className="Problem51-cell" style={{ animation: 'Problem51-h12 6s linear infinite' }}>.</span><span key="13" className="Problem51-cell" style={{ animation: 'Problem51-h13 6s linear infinite' }}>.</span><span key="14" className="Problem51-cell" style={{ animation: 'Problem51-h14 6s linear infinite' }}>.</span></div><div key="3" className="Problem51-gr"><span key="15" className="Problem51-cell" style={{ animation: 'Problem51-h15 6s linear infinite' }}>.</span><span key="16" className="Problem51-cell" style={{ animation: 'Problem51-h16 6s linear infinite' }}>.</span><span key="17" className="Problem51-cell" style={{ animation: 'Problem51-h17 6s linear infinite' }}>.</span><span key="18" className="Problem51-cell" style={{ animation: 'Problem51-h18 6s linear infinite' }}>.</span><span key="19" className="Problem51-cell" style={{ animation: 'Problem51-h19 6s linear infinite' }}>Q</span></div><div key="4" className="Problem51-gr"><span key="20" className="Problem51-cell" style={{ animation: 'Problem51-h20 6s linear infinite' }}>.</span><span key="21" className="Problem51-cell" style={{ animation: 'Problem51-h21 6s linear infinite' }}>.</span><span key="22" className="Problem51-cell" style={{ animation: 'Problem51-h22 6s linear infinite' }}>Q</span><span key="23" className="Problem51-cell" style={{ animation: 'Problem51-h23 6s linear infinite' }}>.</span><span key="24" className="Problem51-cell" style={{ animation: 'Problem51-h24 6s linear infinite' }}>.</span></div></div>
      <div className="Problem51-cap"><span style={{ animationDelay: '0s' }}>Place one queen per row</span><span style={{ animationDelay: '3s' }}>Reject a column or diagonal already hit</span><span style={{ animationDelay: '6s' }}>Keep each valid full board</span></div>
    </div>
  );
}
