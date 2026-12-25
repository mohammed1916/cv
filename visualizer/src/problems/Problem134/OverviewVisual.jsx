export default function OverviewVisual() {
  return (
    <div className="Problem134-wrap" role="img" aria-label="Start station that completes the loop">
      <style>{`
.Problem134-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem134-goal{font-weight:600;text-align:center;max-width:520px}
.Problem134-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem134-cell,.Problem134-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem134-box{min-width:90px}
.Problem134-arrow{color:var(--text-dim)}
.Problem134-grid{display:flex;flex-direction:column;gap:4px}
.Problem134-gr{display:flex;gap:4px;justify-content:center}
.Problem134-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem134-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem134-th{color:var(--text-dim);font-weight:600}
.Problem134-td{min-width:70px;text-align:center;font-family:monospace}
.Problem134-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem134-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem134-cap 9s infinite}
@keyframes Problem134-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem134-wrap *{animation:none !important}.Problem134-cap span:first-child{opacity:1}}
@keyframes Problem134-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem134-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem134-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem134-goal">Start station that completes the loop</div>
      <div className="Problem134-tbl" role="presentation"><div className="Problem134-tr Problem134-th"><span key="h0" className="Problem134-td">station</span><span key="h1" className="Problem134-td">gas</span><span key="h2" className="Problem134-td">cost</span></div><div key="r0" className="Problem134-tr" style={{ animation: 'Problem134-h0 6s linear infinite' }}><span key="c0" className="Problem134-td">0</span><span key="c1" className="Problem134-td">4</span><span key="c2" className="Problem134-td">3</span></div><div key="r1" className="Problem134-tr" style={{ animation: 'Problem134-h1 6s linear infinite' }}><span key="c0" className="Problem134-td">1</span><span key="c1" className="Problem134-td">1</span><span key="c2" className="Problem134-td">2</span></div><div key="r2" className="Problem134-tr" style={{ animation: 'Problem134-h2 6s linear infinite' }}><span key="c0" className="Problem134-td">2</span><span key="c1" className="Problem134-td">3</span><span key="c2" className="Problem134-td">4</span></div></div>
      <div className="Problem134-cap"><span style={{ animationDelay: '0s' }}>Track gas minus cost as you go</span><span style={{ animationDelay: '3s' }}>Reset the start after a dip</span><span style={{ animationDelay: '6s' }}>The reset start that completes the loop wins</span></div>
    </div>
  );
}
