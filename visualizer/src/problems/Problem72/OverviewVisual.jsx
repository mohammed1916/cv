export default function OverviewVisual() {
  return (
    <div className="Problem72-wrap" role="img" aria-label="Fewest edits to turn one word into another">
      <style>{`
.Problem72-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem72-goal{font-weight:600;text-align:center;max-width:520px}
.Problem72-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem72-cell,.Problem72-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem72-box{min-width:90px}
.Problem72-arrow{color:var(--text-dim)}
.Problem72-grid{display:flex;flex-direction:column;gap:4px}
.Problem72-gr{display:flex;gap:4px;justify-content:center}
.Problem72-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem72-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem72-th{color:var(--text-dim);font-weight:600}
.Problem72-td{min-width:70px;text-align:center;font-family:monospace}
.Problem72-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem72-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem72-cap 9s infinite}
@keyframes Problem72-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem72-wrap *{animation:none !important}.Problem72-cap span:first-child{opacity:1}}
@keyframes Problem72-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem72-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem72-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem72-goal">Fewest edits to turn one word into another</div>
      <div className="Problem72-tbl" role="presentation"><div className="Problem72-tr Problem72-th"><span key="h0" className="Problem72-td"></span><span key="h1" className="Problem72-td">c</span><span key="h2" className="Problem72-td">u</span><span key="h3" className="Problem72-td">t</span></div><div key="r0" className="Problem72-tr" style={{ animation: 'Problem72-h0 6s linear infinite' }}><span key="c0" className="Problem72-td">c</span><span key="c1" className="Problem72-td">0</span><span key="c2" className="Problem72-td">1</span><span key="c3" className="Problem72-td">2</span></div><div key="r1" className="Problem72-tr" style={{ animation: 'Problem72-h1 6s linear infinite' }}><span key="c0" className="Problem72-td">a</span><span key="c1" className="Problem72-td">1</span><span key="c2" className="Problem72-td">1</span><span key="c3" className="Problem72-td">2</span></div><div key="r2" className="Problem72-tr" style={{ animation: 'Problem72-h2 6s linear infinite' }}><span key="c0" className="Problem72-td">t</span><span key="c1" className="Problem72-td">2</span><span key="c2" className="Problem72-td">2</span><span key="c3" className="Problem72-td">1</span></div></div>
      <div className="Problem72-cap"><span style={{ animationDelay: '0s' }}>Fill the table cell by cell</span><span style={{ animationDelay: '3s' }}>A match costs nothing, else add 1</span><span style={{ animationDelay: '6s' }}>Read the last cell</span></div>
    </div>
  );
}
