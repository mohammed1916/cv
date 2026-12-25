export default function OverviewVisual() {
  return (
    <div className="Problem86-wrap" role="img" aria-label="Partition a list around a pivot, keeping order">
      <style>{`
.Problem86-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem86-goal{font-weight:600;text-align:center;max-width:520px}
.Problem86-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem86-cell,.Problem86-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem86-box{min-width:90px}
.Problem86-arrow{color:var(--text-dim)}
.Problem86-grid{display:flex;flex-direction:column;gap:4px}
.Problem86-gr{display:flex;gap:4px;justify-content:center}
.Problem86-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem86-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem86-th{color:var(--text-dim);font-weight:600}
.Problem86-td{min-width:70px;text-align:center;font-family:monospace}
.Problem86-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem86-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem86-cap 9s infinite}
@keyframes Problem86-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem86-wrap *{animation:none !important}.Problem86-cap span:first-child{opacity:1}}
@keyframes Problem86-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem86-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem86-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem86-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem86-goal">Partition a list around a pivot, keeping order</div>
      <div className="Problem86-row"><span key="0" className="Problem86-cell" style={{ animation: 'Problem86-h0 6s linear infinite' }}>3</span><span className="Problem86-arrow">→</span><span key="1" className="Problem86-cell" style={{ animation: 'Problem86-h1 6s linear infinite' }}>1</span><span className="Problem86-arrow">→</span><span key="2" className="Problem86-cell" style={{ animation: 'Problem86-h2 6s linear infinite' }}>5</span><span className="Problem86-arrow">→</span><span key="3" className="Problem86-cell" style={{ animation: 'Problem86-h3 6s linear infinite' }}>2</span></div>
      <div className="Problem86-cap"><span style={{ animationDelay: '0s' }}>Split into below-pivot and not-below</span><span style={{ animationDelay: '3s' }}>Keep each side in its order</span><span style={{ animationDelay: '6s' }}>Join the two sides</span></div>
    </div>
  );
}
