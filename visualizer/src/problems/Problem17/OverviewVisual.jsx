export default function OverviewVisual() {
  return (
    <div className="Problem17-wrap" role="img" aria-label="Every letter combination for a digit string">
      <style>{`
.Problem17-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem17-goal{font-weight:600;text-align:center;max-width:520px}
.Problem17-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem17-cell,.Problem17-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem17-box{min-width:90px}
.Problem17-arrow{color:var(--text-dim)}
.Problem17-grid{display:flex;flex-direction:column;gap:4px}
.Problem17-gr{display:flex;gap:4px;justify-content:center}
.Problem17-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem17-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem17-th{color:var(--text-dim);font-weight:600}
.Problem17-td{min-width:70px;text-align:center;font-family:monospace}
.Problem17-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem17-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem17-cap 9s infinite}
@keyframes Problem17-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem17-wrap *{animation:none !important}.Problem17-cap span:first-child{opacity:1}}
@keyframes Problem17-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem17-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem17-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem17-goal">Every letter combination for a digit string</div>
      <div className="Problem17-tbl" role="presentation"><div className="Problem17-tr Problem17-th"><span key="h0" className="Problem17-td">digit 2</span><span key="h1" className="Problem17-td">digit 3</span></div><div key="r0" className="Problem17-tr" style={{ animation: 'Problem17-h0 6s linear infinite' }}><span key="c0" className="Problem17-td">a</span><span key="c1" className="Problem17-td">d</span></div><div key="r1" className="Problem17-tr" style={{ animation: 'Problem17-h1 6s linear infinite' }}><span key="c0" className="Problem17-td">b</span><span key="c1" className="Problem17-td">e</span></div><div key="r2" className="Problem17-tr" style={{ animation: 'Problem17-h2 6s linear infinite' }}><span key="c0" className="Problem17-td">c</span><span key="c1" className="Problem17-td">f</span></div></div>
      <div className="Problem17-cap"><span style={{ animationDelay: '0s' }}>Pick a letter for the first digit</span><span style={{ animationDelay: '3s' }}>Pair it with each letter of the next digit</span><span style={{ animationDelay: '6s' }}>Output each full combination</span></div>
    </div>
  );
}
