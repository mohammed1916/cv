export default function OverviewVisual() {
  return (
    <div className="Problem164-wrap" role="img" aria-label="Largest gap between sorted neighbours, no sort">
      <style>{`
.Problem164-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem164-goal{font-weight:600;text-align:center;max-width:520px}
.Problem164-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem164-cell,.Problem164-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem164-box{min-width:90px}
.Problem164-arrow{color:var(--text-dim)}
.Problem164-grid{display:flex;flex-direction:column;gap:4px}
.Problem164-gr{display:flex;gap:4px;justify-content:center}
.Problem164-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem164-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem164-th{color:var(--text-dim);font-weight:600}
.Problem164-td{min-width:70px;text-align:center;font-family:monospace}
.Problem164-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem164-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem164-cap 9s infinite}
@keyframes Problem164-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem164-wrap *{animation:none !important}.Problem164-cap span:first-child{opacity:1}}
@keyframes Problem164-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem164-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem164-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem164-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem164-goal">Largest gap between sorted neighbours, no sort</div>
      <div className="Problem164-row"><span key="0" className="Problem164-cell" style={{ animation: 'Problem164-h0 6s linear infinite' }}>9</span><span key="1" className="Problem164-cell" style={{ animation: 'Problem164-h1 6s linear infinite' }}>3</span><span key="2" className="Problem164-cell" style={{ animation: 'Problem164-h2 6s linear infinite' }}>7</span><span key="3" className="Problem164-cell" style={{ animation: 'Problem164-h3 6s linear infinite' }}>1</span></div>
      <div className="Problem164-cap"><span style={{ animationDelay: '0s' }}>Bucket values by range</span><span style={{ animationDelay: '3s' }}>Keep min and max per bucket</span><span style={{ animationDelay: '6s' }}>Gaps between buckets give the answer</span></div>
    </div>
  );
}
