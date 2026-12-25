export default function OverviewVisual() {
  return (
    <div className="Problem112-wrap" role="img" aria-label="Does any root-to-leaf path reach the target sum?">
      <style>{`
.Problem112-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem112-goal{font-weight:600;text-align:center;max-width:520px}
.Problem112-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem112-cell,.Problem112-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem112-box{min-width:90px}
.Problem112-arrow{color:var(--text-dim)}
.Problem112-grid{display:flex;flex-direction:column;gap:4px}
.Problem112-gr{display:flex;gap:4px;justify-content:center}
.Problem112-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem112-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem112-th{color:var(--text-dim);font-weight:600}
.Problem112-td{min-width:70px;text-align:center;font-family:monospace}
.Problem112-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem112-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem112-cap 9s infinite}
@keyframes Problem112-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem112-wrap *{animation:none !important}.Problem112-cap span:first-child{opacity:1}}
@keyframes Problem112-t0{0%,0.00%{fill:var(--surface2)}6.67%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}13.33%,100%{fill:var(--surface2)}}
@keyframes Problem112-t1{0%,16.67%{fill:var(--surface2)}23.33%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}30.00%,100%{fill:var(--surface2)}}
@keyframes Problem112-t2{0%,33.33%{fill:var(--surface2)}40.00%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}46.67%,100%{fill:var(--surface2)}}
@keyframes Problem112-t3{0%,50.00%{fill:var(--surface2)}56.67%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}63.33%,100%{fill:var(--surface2)}}
@keyframes Problem112-t4{0%,66.67%{fill:var(--surface2)}73.33%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}80.00%,100%{fill:var(--surface2)}}
@keyframes Problem112-t5{0%,83.33%{fill:var(--surface2)}90.00%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.67%,100%{fill:var(--surface2)}}
`}</style>
      <div className="Problem112-goal">Does any root-to-leaf path reach the target sum?</div>
      <svg className="Problem112-tree" viewBox="0 0 260 142" width="260" height="142" aria-hidden="true"><line x1="130" y1="16" x2="65" y2="58" stroke="var(--border)" strokeWidth="1.5" /><line x1="130" y1="16" x2="195" y2="58" stroke="var(--border)" strokeWidth="1.5" /><line x1="65" y1="58" x2="32.5" y2="100" stroke="var(--border)" strokeWidth="1.5" /><line x1="65" y1="58" x2="97.5" y2="100" stroke="var(--border)" strokeWidth="1.5" /><line x1="195" y1="58" x2="162.5" y2="100" stroke="var(--border)" strokeWidth="1.5" /><g key="0"><circle cx="130" cy="16" r="15" stroke="var(--border)" style={{ animation: 'Problem112-t0 6s linear infinite' }} /><text x="130" y="16" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">5</text></g><g key="1"><circle cx="65" cy="58" r="15" stroke="var(--border)" style={{ animation: 'Problem112-t1 6s linear infinite' }} /><text x="65" y="58" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">4</text></g><g key="2"><circle cx="195" cy="58" r="15" stroke="var(--border)" style={{ animation: 'Problem112-t2 6s linear infinite' }} /><text x="195" y="58" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">8</text></g><g key="3"><circle cx="32.5" cy="100" r="15" stroke="var(--border)" style={{ animation: 'Problem112-t3 6s linear infinite' }} /><text x="32.5" y="100" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">11</text></g><g key="4"><circle cx="97.5" cy="100" r="15" stroke="var(--border)" style={{ animation: 'Problem112-t4 6s linear infinite' }} /><text x="97.5" y="100" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">13</text></g><g key="5"><circle cx="162.5" cy="100" r="15" stroke="var(--border)" style={{ animation: 'Problem112-t5 6s linear infinite' }} /><text x="162.5" y="100" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">4</text></g></svg>
      <div className="Problem112-cap"><span style={{ animationDelay: '0s' }}>Subtract each node value from the remaining sum</span><span style={{ animationDelay: '3s' }}>At a leaf, check what is left</span><span style={{ animationDelay: '6s' }}>One match returns true</span></div>
    </div>
  );
}
