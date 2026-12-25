export default function OverviewVisual() {
  return (
    <div className="Problem49-wrap" role="img" aria-label="Group words that are anagrams of each other">
      <style>{`
.Problem49-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem49-goal{font-weight:600;text-align:center;max-width:520px}
.Problem49-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem49-cell,.Problem49-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem49-box{min-width:90px}
.Problem49-arrow{color:var(--text-dim)}
.Problem49-grid{display:flex;flex-direction:column;gap:4px}
.Problem49-gr{display:flex;gap:4px;justify-content:center}
.Problem49-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem49-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem49-th{color:var(--text-dim);font-weight:600}
.Problem49-td{min-width:70px;text-align:center;font-family:monospace}
.Problem49-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem49-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem49-cap 9s infinite}
@keyframes Problem49-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem49-wrap *{animation:none !important}.Problem49-cap span:first-child{opacity:1}}
@keyframes Problem49-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem49-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem49-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem49-goal">Group words that are anagrams of each other</div>
      <div className="Problem49-tbl" role="presentation"><div className="Problem49-tr Problem49-th"><span key="h0" className="Problem49-td">word</span><span key="h1" className="Problem49-td">sorted key</span></div><div key="r0" className="Problem49-tr" style={{ animation: 'Problem49-h0 6s linear infinite' }}><span key="c0" className="Problem49-td">stop</span><span key="c1" className="Problem49-td">opst</span></div><div key="r1" className="Problem49-tr" style={{ animation: 'Problem49-h1 6s linear infinite' }}><span key="c0" className="Problem49-td">pots</span><span key="c1" className="Problem49-td">opst</span></div><div key="r2" className="Problem49-tr" style={{ animation: 'Problem49-h2 6s linear infinite' }}><span key="c0" className="Problem49-td">cat</span><span key="c1" className="Problem49-td">act</span></div></div>
      <div className="Problem49-cap"><span style={{ animationDelay: '0s' }}>Sort the letters of each word</span><span style={{ animationDelay: '3s' }}>Use the sorted letters as the key</span><span style={{ animationDelay: '6s' }}>Collect words under each key</span></div>
    </div>
  );
}
