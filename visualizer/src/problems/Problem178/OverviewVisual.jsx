export default function OverviewVisual() {
  return (
    <div className="Problem178-wrap" role="img" aria-label="Dense rank: ties share a rank, no gaps">
      <style>{`
.Problem178-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem178-goal{font-weight:600;text-align:center;max-width:520px}
.Problem178-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem178-cell,.Problem178-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem178-box{min-width:90px}
.Problem178-arrow{color:var(--text-dim)}
.Problem178-grid{display:flex;flex-direction:column;gap:4px}
.Problem178-gr{display:flex;gap:4px;justify-content:center}
.Problem178-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem178-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem178-th{color:var(--text-dim);font-weight:600}
.Problem178-td{min-width:70px;text-align:center;font-family:monospace}
.Problem178-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem178-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem178-cap 9s infinite}
@keyframes Problem178-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem178-wrap *{animation:none !important}.Problem178-cap span:first-child{opacity:1}}
@keyframes Problem178-h0{0%,0.00%{background:var(--surface2)}10.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{background:var(--surface2)}}
@keyframes Problem178-h1{0%,25.00%{background:var(--surface2)}35.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{background:var(--surface2)}}
@keyframes Problem178-h2{0%,50.00%{background:var(--surface2)}60.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{background:var(--surface2)}}
@keyframes Problem178-h3{0%,75.00%{background:var(--surface2)}85.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem178-goal">Dense rank: ties share a rank, no gaps</div>
      <div className="Problem178-tbl" role="presentation"><div className="Problem178-tr Problem178-th"><span key="h0" className="Problem178-td">score</span><span key="h1" className="Problem178-td">rank</span></div><div key="r0" className="Problem178-tr" style={{ animation: 'Problem178-h0 6s linear infinite' }}><span key="c0" className="Problem178-td">3.5</span><span key="c1" className="Problem178-td">2</span></div><div key="r1" className="Problem178-tr" style={{ animation: 'Problem178-h1 6s linear infinite' }}><span key="c0" className="Problem178-td">3.9</span><span key="c1" className="Problem178-td">1</span></div><div key="r2" className="Problem178-tr" style={{ animation: 'Problem178-h2 6s linear infinite' }}><span key="c0" className="Problem178-td">3.5</span><span key="c1" className="Problem178-td">2</span></div><div key="r3" className="Problem178-tr" style={{ animation: 'Problem178-h3 6s linear infinite' }}><span key="c0" className="Problem178-td">2.1</span><span key="c1" className="Problem178-td">3</span></div></div>
      <div className="Problem178-cap"><span style={{ animationDelay: '0s' }}>Sort high to low</span><span style={{ animationDelay: '3s' }}>Equal scores share a rank</span><span style={{ animationDelay: '6s' }}>The next distinct score gets the next rank</span></div>
    </div>
  );
}
