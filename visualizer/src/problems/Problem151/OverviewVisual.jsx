export default function OverviewVisual() {
  return (
    <div className="Problem151-wrap" role="img" aria-label="Reverse the order of words in a sentence">
      <style>{`
.Problem151-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem151-goal{font-weight:600;text-align:center;max-width:520px}
.Problem151-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem151-cell,.Problem151-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem151-box{min-width:90px}
.Problem151-arrow{color:var(--text-dim)}
.Problem151-grid{display:flex;flex-direction:column;gap:4px}
.Problem151-gr{display:flex;gap:4px;justify-content:center}
.Problem151-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem151-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem151-th{color:var(--text-dim);font-weight:600}
.Problem151-td{min-width:70px;text-align:center;font-family:monospace}
.Problem151-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem151-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem151-cap 9s infinite}
@keyframes Problem151-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem151-wrap *{animation:none !important}.Problem151-cap span:first-child{opacity:1}}
@keyframes Problem151-h0{0%,0.00%{background:var(--surface2)}13.33%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}26.67%,100%{background:var(--surface2)}}
@keyframes Problem151-h1{0%,33.33%{background:var(--surface2)}46.67%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}60.00%,100%{background:var(--surface2)}}
@keyframes Problem151-h2{0%,66.67%{background:var(--surface2)}80.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}93.33%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem151-goal">Reverse the order of words in a sentence</div>
      <div className="Problem151-row"><span key="0" className="Problem151-cell" style={{ animation: 'Problem151-h0 6s linear infinite' }}>sky</span><span key="1" className="Problem151-cell" style={{ animation: 'Problem151-h1 6s linear infinite' }}>blue</span><span key="2" className="Problem151-cell" style={{ animation: 'Problem151-h2 6s linear infinite' }}>is</span></div>
      <div className="Problem151-cap"><span style={{ animationDelay: '0s' }}>Split into words</span><span style={{ animationDelay: '3s' }}>Reverse the word list</span><span style={{ animationDelay: '6s' }}>Join with one space</span></div>
    </div>
  );
}
