export default function OverviewVisual() {
  return (
    <div className="Problem57-wrap" role="img" aria-label="Insert an interval and merge what it overlaps">
      <style>{`
.Problem57-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem57-goal{font-weight:600;text-align:center;max-width:520px}
.Problem57-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem57-cell,.Problem57-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem57-box{min-width:90px}
.Problem57-arrow{color:var(--text-dim)}
.Problem57-grid{display:flex;flex-direction:column;gap:4px}
.Problem57-gr{display:flex;gap:4px;justify-content:center}
.Problem57-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem57-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem57-th{color:var(--text-dim);font-weight:600}
.Problem57-td{min-width:70px;text-align:center;font-family:monospace}
.Problem57-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem57-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem57-cap 9s infinite}
@keyframes Problem57-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem57-wrap *{animation:none !important}.Problem57-cap span:first-child{opacity:1}}
@keyframes Problem57-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem57-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem57-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem57-goal">Insert an interval and merge what it overlaps</div>
      <div className="Problem57-tbl" role="presentation"><div className="Problem57-tr Problem57-th"><span key="h0" className="Problem57-td">start</span><span key="h1" className="Problem57-td">end</span><span key="h2" className="Problem57-td">status</span></div><div key="r0" className="Problem57-tr" style={{ animation: 'Problem57-h0 6s linear infinite' }}><span key="c0" className="Problem57-td">1</span><span key="c1" className="Problem57-td">2</span><span key="c2" className="Problem57-td">before</span></div><div key="r1" className="Problem57-tr" style={{ animation: 'Problem57-h1 6s linear infinite' }}><span key="c0" className="Problem57-td">3</span><span key="c1" className="Problem57-td">5</span><span key="c2" className="Problem57-td">overlaps</span></div><div key="r2" className="Problem57-tr" style={{ animation: 'Problem57-h2 6s linear infinite' }}><span key="c0" className="Problem57-td">6</span><span key="c1" className="Problem57-td">7</span><span key="c2" className="Problem57-td">after</span></div></div>
      <div className="Problem57-cap"><span style={{ animationDelay: '0s' }}>Keep intervals ending before it</span><span style={{ animationDelay: '3s' }}>Merge every one it overlaps</span><span style={{ animationDelay: '6s' }}>Keep those starting after it</span></div>
    </div>
  );
}
