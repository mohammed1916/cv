export default function OverviewVisual() {
  return (
    <div className="Problem211-wrap" role="img" aria-label="Words with a wildcard search">
      <style>{`
.Problem211-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem211-goal{font-weight:600;text-align:center;max-width:520px}
.Problem211-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem211-cell,.Problem211-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem211-box{min-width:90px}
.Problem211-arrow{color:var(--text-dim)}
.Problem211-grid{display:flex;flex-direction:column;gap:4px}
.Problem211-gr{display:flex;gap:4px;justify-content:center}
.Problem211-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem211-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem211-th{color:var(--text-dim);font-weight:600}
.Problem211-td{min-width:70px;text-align:center;font-family:monospace}
.Problem211-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem211-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem211-cap 9s infinite}
@keyframes Problem211-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem211-wrap *{animation:none !important}.Problem211-cap span:first-child{opacity:1}}
@keyframes Problem211-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem211-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem211-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem211-goal">Words with a wildcard search</div>
      <div className="Problem211-tbl" role="presentation"><div className="Problem211-tr Problem211-th"><span key="h0" className="Problem211-td">op</span><span key="h1" className="Problem211-td">arg</span></div><div key="r0" className="Problem211-tr" style={{ animation: 'Problem211-h0 6s linear infinite' }}><span key="c0" className="Problem211-td">add</span><span key="c1" className="Problem211-td">bad</span></div><div key="r1" className="Problem211-tr" style={{ animation: 'Problem211-h1 6s linear infinite' }}><span key="c0" className="Problem211-td">add</span><span key="c1" className="Problem211-td">dad</span></div><div key="r2" className="Problem211-tr" style={{ animation: 'Problem211-h2 6s linear infinite' }}><span key="c0" className="Problem211-td">search</span><span key="c1" className="Problem211-td">b.d</span></div></div>
      <div className="Problem211-cap"><span style={{ animationDelay: '0s' }}>Store each word in a trie</span><span style={{ animationDelay: '3s' }}>A dot matches any one letter</span><span style={{ animationDelay: '6s' }}>Search branches on each dot</span></div>
    </div>
  );
}
