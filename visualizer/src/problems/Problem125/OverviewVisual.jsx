export default function OverviewVisual() {
  return (
    <div className="Problem125-wrap" role="img" aria-label="Palindrome after ignoring symbols and case">
      <style>{`
.Problem125-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem125-goal{font-weight:600;text-align:center;max-width:520px}
.Problem125-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem125-cell,.Problem125-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem125-box{min-width:90px}
.Problem125-arrow{color:var(--text-dim)}
.Problem125-grid{display:flex;flex-direction:column;gap:4px}
.Problem125-gr{display:flex;gap:4px;justify-content:center}
.Problem125-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem125-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem125-th{color:var(--text-dim);font-weight:600}
.Problem125-td{min-width:70px;text-align:center;font-family:monospace}
.Problem125-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem125-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem125-cap 9s infinite}
@keyframes Problem125-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem125-wrap *{animation:none !important}.Problem125-cap span:first-child{opacity:1}}
@keyframes Problem125-h0{0%,0.00%{background:var(--surface2)}8.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}16.00%,100%{background:var(--surface2)}}
@keyframes Problem125-h1{0%,20.00%{background:var(--surface2)}28.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}36.00%,100%{background:var(--surface2)}}
@keyframes Problem125-h2{0%,40.00%{background:var(--surface2)}48.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}56.00%,100%{background:var(--surface2)}}
@keyframes Problem125-h3{0%,60.00%{background:var(--surface2)}68.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}76.00%,100%{background:var(--surface2)}}
@keyframes Problem125-h4{0%,80.00%{background:var(--surface2)}88.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}96.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem125-goal">Palindrome after ignoring symbols and case</div>
      <div className="Problem125-row"><span key="0" className="Problem125-cell" style={{ animation: 'Problem125-h0 6s linear infinite' }}>R</span><span key="1" className="Problem125-cell" style={{ animation: 'Problem125-h1 6s linear infinite' }}>i</span><span key="2" className="Problem125-cell" style={{ animation: 'Problem125-h2 6s linear infinite' }}>s</span><span key="3" className="Problem125-cell" style={{ animation: 'Problem125-h3 6s linear infinite' }}>e</span><span key="4" className="Problem125-cell" style={{ animation: 'Problem125-h4 6s linear infinite' }}>!</span></div>
      <div className="Problem125-cap"><span style={{ animationDelay: '0s' }}>Skip non-letters from both ends</span><span style={{ animationDelay: '3s' }}>Compare lowercase characters</span><span style={{ animationDelay: '6s' }}>Stop at the first mismatch</span></div>
    </div>
  );
}
