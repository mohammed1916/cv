export default function OverviewVisual() {
  return (
    <div className="Problem132-wrap" role="img" aria-label="Fewest cuts for palindromic pieces">
      <style>{`
.Problem132-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem132-goal{font-weight:600;text-align:center;max-width:520px}
.Problem132-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem132-cell,.Problem132-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem132-box{min-width:90px}
.Problem132-arrow{color:var(--text-dim)}
.Problem132-grid{display:flex;flex-direction:column;gap:4px}
.Problem132-gr{display:flex;gap:4px;justify-content:center}
.Problem132-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem132-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem132-th{color:var(--text-dim);font-weight:600}
.Problem132-td{min-width:70px;text-align:center;font-family:monospace}
.Problem132-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem132-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem132-cap 9s infinite}
@keyframes Problem132-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem132-wrap *{animation:none !important}.Problem132-cap span:first-child{opacity:1}}
@keyframes Problem132-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem132-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem132-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem132-goal">Fewest cuts for palindromic pieces</div>
      <div className="Problem132-row"><span key="0" className="Problem132-cell" style={{ animation: 'Problem132-h0 6s linear infinite' }}>a</span><span key="1" className="Problem132-cell" style={{ animation: 'Problem132-h1 6s linear infinite' }}>a</span><span key="2" className="Problem132-cell" style={{ animation: 'Problem132-h2 6s linear infinite' }}>b</span></div>
      <div className="Problem132-cap"><span style={{ animationDelay: '0s' }}>Find palindrome spans</span><span style={{ animationDelay: '3s' }}>Best cuts is the minimum over ends</span><span style={{ animationDelay: '6s' }}>Read the value at the end</span></div>
    </div>
  );
}
