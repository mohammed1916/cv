export default function OverviewVisual() {
  return (
    <div className="Problem14-wrap" role="img" aria-label="Longest prefix shared by every word">
      <style>{`
.Problem14-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem14-goal{font-weight:600;text-align:center;max-width:520px}
.Problem14-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem14-cell,.Problem14-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem14-box{min-width:90px}
.Problem14-arrow{color:var(--text-dim)}
.Problem14-grid{display:flex;flex-direction:column;gap:4px}
.Problem14-gr{display:flex;gap:4px;justify-content:center}
.Problem14-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem14-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem14-th{color:var(--text-dim);font-weight:600}
.Problem14-td{min-width:70px;text-align:center;font-family:monospace}
.Problem14-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem14-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem14-cap 9s infinite}
@keyframes Problem14-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem14-wrap *{animation:none !important}.Problem14-cap span:first-child{opacity:1}}
@keyframes Problem14-h0{0%,0.00%{background:var(--surface2)}40.00%{background:color-mix(in srgb, var(--primary) 45%, var(--surface2))}80.00%,100%{background:var(--surface2)}}
`}</style>
      <div className="Problem14-goal">Longest prefix shared by every word</div>
      <div className="Problem14-tbl" role="presentation"><div className="Problem14-tr Problem14-th"><span key="h0" className="Problem14-td">word 1</span><span key="h1" className="Problem14-td">word 2</span><span key="h2" className="Problem14-td">word 3</span></div><div key="r0" className="Problem14-tr" style={{ animation: 'Problem14-h0 6s linear infinite' }}><span key="c0" className="Problem14-td">dogfish</span><span key="c1" className="Problem14-td">dogma</span><span key="c2" className="Problem14-td">doghouse</span></div></div>
      <div className="Problem14-cap"><span style={{ animationDelay: '0s' }}>Compare the first letters</span><span style={{ animationDelay: '3s' }}>Keep letters every word shares</span><span style={{ animationDelay: '6s' }}>Stop at the first mismatch</span></div>
    </div>
  );
}
