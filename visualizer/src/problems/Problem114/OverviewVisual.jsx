export default function OverviewVisual() {
  return (
    <div className="Problem114-wrap" role="img" aria-label="Flatten a tree into a preorder chain">
      <style>{`
.Problem114-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem114-goal{font-weight:600;text-align:center;max-width:520px}
.Problem114-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem114-cell,.Problem114-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem114-box{min-width:90px}
.Problem114-arrow{color:var(--text-dim)}
.Problem114-grid{display:flex;flex-direction:column;gap:4px}
.Problem114-gr{display:flex;gap:4px;justify-content:center}
.Problem114-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem114-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem114-th{color:var(--text-dim);font-weight:600}
.Problem114-td{min-width:70px;text-align:center;font-family:monospace}
.Problem114-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem114-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem114-cap 9s infinite}
@keyframes Problem114-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem114-wrap *{animation:none !important}.Problem114-cap span:first-child{opacity:1}}
@keyframes Problem114-t0{0%,0.00%{fill:var(--surface2)}8.00%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}16.00%,100%{fill:var(--surface2)}}
@keyframes Problem114-t1{0%,20.00%{fill:var(--surface2)}28.00%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}36.00%,100%{fill:var(--surface2)}}
@keyframes Problem114-t2{0%,40.00%{fill:var(--surface2)}48.00%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}56.00%,100%{fill:var(--surface2)}}
@keyframes Problem114-t3{0%,60.00%{fill:var(--surface2)}68.00%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}76.00%,100%{fill:var(--surface2)}}
@keyframes Problem114-t4{0%,80.00%{fill:var(--surface2)}88.00%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.00%,100%{fill:var(--surface2)}}
`}</style>
      <div className="Problem114-goal">Flatten a tree into a preorder chain</div>
      <svg className="Problem114-tree" viewBox="0 0 260 142" width="260" height="142" aria-hidden="true"><line x1="130" y1="16" x2="65" y2="58" stroke="var(--border)" strokeWidth="1.5" /><line x1="130" y1="16" x2="195" y2="58" stroke="var(--border)" strokeWidth="1.5" /><line x1="65" y1="58" x2="32.5" y2="100" stroke="var(--border)" strokeWidth="1.5" /><line x1="65" y1="58" x2="97.5" y2="100" stroke="var(--border)" strokeWidth="1.5" /><g key="0"><circle cx="130" cy="16" r="15" stroke="var(--border)" style={{ animation: 'Problem114-t0 6s linear infinite' }} /><text x="130" y="16" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">1</text></g><g key="1"><circle cx="65" cy="58" r="15" stroke="var(--border)" style={{ animation: 'Problem114-t1 6s linear infinite' }} /><text x="65" y="58" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">2</text></g><g key="2"><circle cx="195" cy="58" r="15" stroke="var(--border)" style={{ animation: 'Problem114-t2 6s linear infinite' }} /><text x="195" y="58" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">5</text></g><g key="3"><circle cx="32.5" cy="100" r="15" stroke="var(--border)" style={{ animation: 'Problem114-t3 6s linear infinite' }} /><text x="32.5" y="100" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">3</text></g><g key="4"><circle cx="97.5" cy="100" r="15" stroke="var(--border)" style={{ animation: 'Problem114-t4 6s linear infinite' }} /><text x="97.5" y="100" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">4</text></g></svg>
      <div className="Problem114-cap"><span style={{ animationDelay: '0s' }}>Flatten left and right subtrees</span><span style={{ animationDelay: '3s' }}>Move the left subtree to the right</span><span style={{ animationDelay: '6s' }}>Attach the old right side at the end</span></div>
    </div>
  );
}
