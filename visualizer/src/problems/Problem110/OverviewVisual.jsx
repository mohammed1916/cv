export default function OverviewVisual() {
  return (
    <div className="Problem110-wrap" role="img" aria-label="Check every node&#39;s subtrees differ in height by at most one">
      <style>{`
.Problem110-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem110-goal{font-weight:600;text-align:center;max-width:520px}
.Problem110-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem110-cell,.Problem110-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem110-box{min-width:90px}
.Problem110-arrow{color:var(--text-dim)}
.Problem110-grid{display:flex;flex-direction:column;gap:4px}
.Problem110-gr{display:flex;gap:4px;justify-content:center}
.Problem110-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem110-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem110-th{color:var(--text-dim);font-weight:600}
.Problem110-td{min-width:70px;text-align:center;font-family:monospace}
.Problem110-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem110-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem110-cap 9s infinite}
@keyframes Problem110-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem110-wrap *{animation:none !important}.Problem110-cap span:first-child{opacity:1}}
@keyframes Problem110-t0{0%,0.00%{fill:var(--surface2)}5.71%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}11.43%,100%{fill:var(--surface2)}}
@keyframes Problem110-t1{0%,14.29%{fill:var(--surface2)}20.00%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}25.71%,100%{fill:var(--surface2)}}
@keyframes Problem110-t2{0%,28.57%{fill:var(--surface2)}34.29%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}40.00%,100%{fill:var(--surface2)}}
@keyframes Problem110-t3{0%,42.86%{fill:var(--surface2)}48.57%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}54.29%,100%{fill:var(--surface2)}}
@keyframes Problem110-t4{0%,57.14%{fill:var(--surface2)}62.86%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}68.57%,100%{fill:var(--surface2)}}
@keyframes Problem110-t5{0%,71.43%{fill:var(--surface2)}77.14%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}82.86%,100%{fill:var(--surface2)}}
@keyframes Problem110-t6{0%,85.71%{fill:var(--surface2)}91.43%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}97.14%,100%{fill:var(--surface2)}}
`}</style>
      <div className="Problem110-goal">Check every node&#39;s subtrees differ in height by at most one</div>
      <svg className="Problem110-tree" viewBox="0 0 260 142" width="260" height="142" aria-hidden="true"><line x1="130" y1="16" x2="65" y2="58" stroke="var(--border)" strokeWidth="1.5" /><line x1="130" y1="16" x2="195" y2="58" stroke="var(--border)" strokeWidth="1.5" /><line x1="65" y1="58" x2="32.5" y2="100" stroke="var(--border)" strokeWidth="1.5" /><line x1="65" y1="58" x2="97.5" y2="100" stroke="var(--border)" strokeWidth="1.5" /><line x1="195" y1="58" x2="162.5" y2="100" stroke="var(--border)" strokeWidth="1.5" /><line x1="195" y1="58" x2="227.5" y2="100" stroke="var(--border)" strokeWidth="1.5" /><g key="0"><circle cx="130" cy="16" r="15" stroke="var(--border)" style={{ animation: 'Problem110-t0 6s linear infinite' }} /><text x="130" y="16" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">3</text></g><g key="1"><circle cx="65" cy="58" r="15" stroke="var(--border)" style={{ animation: 'Problem110-t1 6s linear infinite' }} /><text x="65" y="58" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">9</text></g><g key="2"><circle cx="195" cy="58" r="15" stroke="var(--border)" style={{ animation: 'Problem110-t2 6s linear infinite' }} /><text x="195" y="58" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">20</text></g><g key="3"><circle cx="32.5" cy="100" r="15" stroke="var(--border)" style={{ animation: 'Problem110-t3 6s linear infinite' }} /><text x="32.5" y="100" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">null</text></g><g key="4"><circle cx="97.5" cy="100" r="15" stroke="var(--border)" style={{ animation: 'Problem110-t4 6s linear infinite' }} /><text x="97.5" y="100" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">null</text></g><g key="5"><circle cx="162.5" cy="100" r="15" stroke="var(--border)" style={{ animation: 'Problem110-t5 6s linear infinite' }} /><text x="162.5" y="100" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">15</text></g><g key="6"><circle cx="227.5" cy="100" r="15" stroke="var(--border)" style={{ animation: 'Problem110-t6 6s linear infinite' }} /><text x="227.5" y="100" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">7</text></g></svg>
      <div className="Problem110-cap"><span style={{ animationDelay: '0s' }}>Measure left and right heights</span><span style={{ animationDelay: '3s' }}>A difference over one fails</span><span style={{ animationDelay: '6s' }}>Stop at the first failure</span></div>
    </div>
  );
}
