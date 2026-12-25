export default function OverviewVisual() {
  return (
    <div className="Problem98-wrap" role="img" aria-label="Every node must sit between its ancestor bounds">
      <style>{`
.Problem98-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem98-goal{font-weight:600;text-align:center;max-width:520px}
.Problem98-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem98-cell,.Problem98-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem98-box{min-width:90px}
.Problem98-arrow{color:var(--text-dim)}
.Problem98-grid{display:flex;flex-direction:column;gap:4px}
.Problem98-gr{display:flex;gap:4px;justify-content:center}
.Problem98-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem98-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem98-th{color:var(--text-dim);font-weight:600}
.Problem98-td{min-width:70px;text-align:center;font-family:monospace}
.Problem98-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem98-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem98-cap 9s infinite}
@keyframes Problem98-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem98-wrap *{animation:none !important}.Problem98-cap span:first-child{opacity:1}}
@keyframes Problem98-t0{0%,0.00%{fill:var(--surface2)}13.33%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{fill:var(--surface2)}}
@keyframes Problem98-t1{0%,33.33%{fill:var(--surface2)}46.67%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{fill:var(--surface2)}}
@keyframes Problem98-t2{0%,66.67%{fill:var(--surface2)}80.00%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{fill:var(--surface2)}}
`}</style>
      <div className="Problem98-goal">Every node must sit between its ancestor bounds</div>
      <svg className="Problem98-tree" viewBox="0 0 260 142" width="260" height="142" aria-hidden="true"><line x1="130" y1="16" x2="65" y2="58" stroke="var(--border)" strokeWidth="1.5" /><line x1="130" y1="16" x2="195" y2="58" stroke="var(--border)" strokeWidth="1.5" /><g key="0"><circle cx="130" cy="16" r="15" stroke="var(--border)" style={{ animation: 'Problem98-t0 6s linear infinite' }} /><text x="130" y="16" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">2</text></g><g key="1"><circle cx="65" cy="58" r="15" stroke="var(--border)" style={{ animation: 'Problem98-t1 6s linear infinite' }} /><text x="65" y="58" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">1</text></g><g key="2"><circle cx="195" cy="58" r="15" stroke="var(--border)" style={{ animation: 'Problem98-t2 6s linear infinite' }} /><text x="195" y="58" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">3</text></g></svg>
      <div className="Problem98-cap"><span style={{ animationDelay: '0s' }}>Carry a min and max bound downward</span><span style={{ animationDelay: '3s' }}>Each node must fit its bound</span><span style={{ animationDelay: '6s' }}>Fail at the first node that breaks it</span></div>
    </div>
  );
}
