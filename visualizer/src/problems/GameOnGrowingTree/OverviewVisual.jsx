export default function OverviewVisual() {
  return (
    <div className="GameOnGrowingTree-wrap" role="img" aria-label="Each query hangs a new leaf under an old node; score after each step">
      <style>{`
.GameOnGrowingTree-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.GameOnGrowingTree-goal{font-weight:600;text-align:center;max-width:520px}
.GameOnGrowingTree-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.GameOnGrowingTree-cell,.GameOnGrowingTree-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.GameOnGrowingTree-box{min-width:90px}
.GameOnGrowingTree-arrow{color:var(--text-dim)}
.GameOnGrowingTree-grid{display:flex;flex-direction:column;gap:4px}
.GameOnGrowingTree-gr{display:flex;gap:4px;justify-content:center}
.GameOnGrowingTree-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.GameOnGrowingTree-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.GameOnGrowingTree-th{color:var(--text-dim);font-weight:600}
.GameOnGrowingTree-td{min-width:70px;text-align:center;font-family:monospace}
.GameOnGrowingTree-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.GameOnGrowingTree-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:GameOnGrowingTree-cap 9s infinite}
@keyframes GameOnGrowingTree-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.GameOnGrowingTree-wrap *{animation:none !important}.GameOnGrowingTree-cap span:first-child{opacity:1}}
@keyframes GameOnGrowingTree-t0{0%,0.00%{fill:var(--surface2)}5.71%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}11.43%,100%{fill:var(--surface2)}}
@keyframes GameOnGrowingTree-t1{0%,14.29%{fill:var(--surface2)}20.00%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}25.71%,100%{fill:var(--surface2)}}
@keyframes GameOnGrowingTree-t2{0%,28.57%{fill:var(--surface2)}34.29%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}40.00%,100%{fill:var(--surface2)}}
@keyframes GameOnGrowingTree-t3{0%,42.86%{fill:var(--surface2)}48.57%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}54.29%,100%{fill:var(--surface2)}}
@keyframes GameOnGrowingTree-t4{0%,57.14%{fill:var(--surface2)}62.86%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}68.57%,100%{fill:var(--surface2)}}
@keyframes GameOnGrowingTree-t5{0%,71.43%{fill:var(--surface2)}77.14%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}82.86%,100%{fill:var(--surface2)}}
@keyframes GameOnGrowingTree-t6{0%,85.71%{fill:var(--surface2)}91.43%{fill:color-mix(in srgb, var(--primary) 45%, var(--surface2))}97.14%,100%{fill:var(--surface2)}}
`}</style>
      <div className="GameOnGrowingTree-goal">Each query hangs a new leaf under an old node; score after each step</div>
      <svg className="GameOnGrowingTree-tree" viewBox="0 0 260 142" width="260" height="142" aria-hidden="true"><line x1="130" y1="16" x2="65" y2="58" stroke="var(--border)" strokeWidth="1.5" /><line x1="130" y1="16" x2="195" y2="58" stroke="var(--border)" strokeWidth="1.5" /><line x1="65" y1="58" x2="32.5" y2="100" stroke="var(--border)" strokeWidth="1.5" /><line x1="65" y1="58" x2="97.5" y2="100" stroke="var(--border)" strokeWidth="1.5" /><line x1="195" y1="58" x2="162.5" y2="100" stroke="var(--border)" strokeWidth="1.5" /><line x1="195" y1="58" x2="227.5" y2="100" stroke="var(--border)" strokeWidth="1.5" /><g key="0"><circle cx="130" cy="16" r="15" stroke="var(--border)" style={{ animation: 'GameOnGrowingTree-t0 6s linear infinite' }} /><text x="130" y="16" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">1</text></g><g key="1"><circle cx="65" cy="58" r="15" stroke="var(--border)" style={{ animation: 'GameOnGrowingTree-t1 6s linear infinite' }} /><text x="65" y="58" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">2</text></g><g key="2"><circle cx="195" cy="58" r="15" stroke="var(--border)" style={{ animation: 'GameOnGrowingTree-t2 6s linear infinite' }} /><text x="195" y="58" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">3</text></g><g key="3"><circle cx="32.5" cy="100" r="15" stroke="var(--border)" style={{ animation: 'GameOnGrowingTree-t3 6s linear infinite' }} /><text x="32.5" y="100" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">4</text></g><g key="4"><circle cx="97.5" cy="100" r="15" stroke="var(--border)" style={{ animation: 'GameOnGrowingTree-t4 6s linear infinite' }} /><text x="97.5" y="100" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">5</text></g><g key="5"><circle cx="162.5" cy="100" r="15" stroke="var(--border)" style={{ animation: 'GameOnGrowingTree-t5 6s linear infinite' }} /><text x="162.5" y="100" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">6</text></g><g key="6"><circle cx="227.5" cy="100" r="15" stroke="var(--border)" style={{ animation: 'GameOnGrowingTree-t6 6s linear infinite' }} /><text x="227.5" y="100" textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize="11">7</text></g></svg>
      <div className="GameOnGrowingTree-cap"><span style={{ animationDelay: '0s' }}>Attach the new vertex under its parent</span><span style={{ animationDelay: '3s' }}>Recompute the score for this shape</span><span style={{ animationDelay: '6s' }}>Report the score after each query</span></div>
    </div>
  );
}
