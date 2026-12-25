export default function OverviewVisual() {
  return (
    <div className="Problem175-wrap" role="img" aria-label="Join people with addresses, keep the unmatched">
      <style>{`
.Problem175-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem175-goal{font-weight:600;text-align:center;max-width:520px}
.Problem175-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem175-cell,.Problem175-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem175-box{min-width:90px}
.Problem175-arrow{color:var(--text-dim)}
.Problem175-grid{display:flex;flex-direction:column;gap:4px}
.Problem175-gr{display:flex;gap:4px;justify-content:center}
.Problem175-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem175-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem175-th{color:var(--text-dim);font-weight:600}
.Problem175-td{min-width:70px;text-align:center;font-family:monospace}
.Problem175-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem175-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem175-cap 9s infinite}
@keyframes Problem175-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem175-wrap *{animation:none !important}.Problem175-cap span:first-child{opacity:1}}
@keyframes Problem175-h0{0%,0.00%{background:var(--surface2)}20.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}40.00%,100%{background:var(--surface2)}}
@keyframes Problem175-h1{0%,50.00%{background:var(--surface2)}70.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}90.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem175-goal">Join people with addresses, keep the unmatched</div>
      <div className="Problem175-tbl" role="presentation"><div className="Problem175-tr Problem175-th"><span key="h0" className="Problem175-td">person</span><span key="h1" className="Problem175-td">city</span></div><div key="r0" className="Problem175-tr" style={{ animation: 'Problem175-h0 6s linear infinite' }}><span key="c0" className="Problem175-td">Ada</span><span key="c1" className="Problem175-td">Leeds</span></div><div key="r1" className="Problem175-tr" style={{ animation: 'Problem175-h1 6s linear infinite' }}><span key="c0" className="Problem175-td">Ben</span><span key="c1" className="Problem175-td">null</span></div></div>
      <div className="Problem175-cap"><span style={{ animationDelay: '0s' }}>Match by address id</span><span style={{ animationDelay: '3s' }}>Keep people with no address</span><span style={{ animationDelay: '6s' }}>Fill the missing place with null</span></div>
    </div>
  );
}
