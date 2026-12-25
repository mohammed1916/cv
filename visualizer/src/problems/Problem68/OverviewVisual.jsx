export default function OverviewVisual() {
  return (
    <div className="Problem68-wrap" role="img" aria-label="Justify words to a fixed line width">
      <style>{`
.Problem68-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem68-goal{font-weight:600;text-align:center;max-width:520px}
.Problem68-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem68-cell,.Problem68-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem68-box{min-width:90px}
.Problem68-arrow{color:var(--text-dim)}
.Problem68-grid{display:flex;flex-direction:column;gap:4px}
.Problem68-gr{display:flex;gap:4px;justify-content:center}
.Problem68-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem68-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem68-th{color:var(--text-dim);font-weight:600}
.Problem68-td{min-width:70px;text-align:center;font-family:monospace}
.Problem68-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem68-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem68-cap 9s infinite}
@keyframes Problem68-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem68-wrap *{animation:none !important}.Problem68-cap span:first-child{opacity:1}}
@keyframes Problem68-h0{0%,0.00%{background:var(--surface2)}20.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}40.00%,100%{background:var(--surface2)}}
@keyframes Problem68-h1{0%,50.00%{background:var(--surface2)}70.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}90.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem68-goal">Justify words to a fixed line width</div>
      <div className="Problem68-tbl" role="presentation"><div className="Problem68-tr Problem68-th"><span key="h0" className="Problem68-td">line</span><span key="h1" className="Problem68-td">content</span></div><div key="r0" className="Problem68-tr" style={{ animation: 'Problem68-h0 6s linear infinite' }}><span key="c0" className="Problem68-td">1</span><span key="c1" className="Problem68-td">ab  cd</span></div><div key="r1" className="Problem68-tr" style={{ animation: 'Problem68-h1 6s linear infinite' }}><span key="c0" className="Problem68-td">2</span><span key="c1" className="Problem68-td">ef</span></div></div>
      <div className="Problem68-cap"><span style={{ animationDelay: '0s' }}>Pack as many words as fit</span><span style={{ animationDelay: '3s' }}>Spread spaces, left gaps wider</span><span style={{ animationDelay: '6s' }}>Left-justify the last line</span></div>
    </div>
  );
}
