export default function OverviewVisual() {
  return (
    <div className="Problem60-wrap" role="img" aria-label="The k-th permutation without listing them all">
      <style>{`
.Problem60-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem60-goal{font-weight:600;text-align:center;max-width:520px}
.Problem60-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem60-cell,.Problem60-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem60-box{min-width:90px}
.Problem60-arrow{color:var(--text-dim)}
.Problem60-grid{display:flex;flex-direction:column;gap:4px}
.Problem60-gr{display:flex;gap:4px;justify-content:center}
.Problem60-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem60-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem60-th{color:var(--text-dim);font-weight:600}
.Problem60-td{min-width:70px;text-align:center;font-family:monospace}
.Problem60-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem60-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem60-cap 9s infinite}
@keyframes Problem60-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem60-wrap *{animation:none !important}.Problem60-cap span:first-child{opacity:1}}
@keyframes Problem60-t0{0%,0.00%{fill:var(--surface2)}10.00%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}20.00%,100%{fill:var(--surface2)}}
@keyframes Problem60-t1{0%,25.00%{fill:var(--surface2)}35.00%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}45.00%,100%{fill:var(--surface2)}}
@keyframes Problem60-t2{0%,50.00%{fill:var(--surface2)}60.00%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}70.00%,100%{fill:var(--surface2)}}
@keyframes Problem60-t3{0%,75.00%{fill:var(--surface2)}85.00%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}95.00%,100%{fill:var(--surface2)}}
`}</style>
      <div className="Problem60-goal">The k-th permutation without listing them all</div>
      <svg className="Problem60-tree" viewBox="0 0 260 142" width="260" height="142" aria-hidden="true"><line x1="130" y1="16" x2="65" y2="58" stroke="var(--border)" strokeWidth="1.5" /><line x1="130" y1="16" x2="195" y2="58" stroke="var(--border)" strokeWidth="1.5" /><line x1="65" y1="58" x2="32.5" y2="100" stroke="var(--border)" strokeWidth="1.5" /><g key="0"><circle cx="130" cy="16" r="15" stroke="var(--border)" style={{ animation: 'Problem60-t0 6s linear infinite' }} /><text x="130" y="16" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">1</text></g><g key="1"><circle cx="65" cy="58" r="15" stroke="var(--border)" style={{ animation: 'Problem60-t1 6s linear infinite' }} /><text x="65" y="58" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">2</text></g><g key="2"><circle cx="195" cy="58" r="15" stroke="var(--border)" style={{ animation: 'Problem60-t2 6s linear infinite' }} /><text x="195" y="58" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">3</text></g><g key="3"><circle cx="32.5" cy="100" r="15" stroke="var(--border)" style={{ animation: 'Problem60-t3 6s linear infinite' }} /><text x="32.5" y="100" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">4</text></g></svg>
      <div className="Problem60-cap"><span style={{ animationDelay: '0s' }}>Count permutations under each first digit</span><span style={{ animationDelay: '3s' }}>Skip whole blocks until k falls inside</span><span style={{ animationDelay: '6s' }}>Choose the digit for this position</span></div>
    </div>
  );
}
