export default function OverviewVisual() {
  return (
    <div className="Problem140-wrap" role="img" aria-label="Every sentence from dictionary word splits">
      <style>{`
.Problem140-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem140-goal{font-weight:600;text-align:center;max-width:520px}
.Problem140-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem140-cell,.Problem140-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem140-box{min-width:90px}
.Problem140-arrow{color:var(--text-dim)}
.Problem140-grid{display:flex;flex-direction:column;gap:4px}
.Problem140-gr{display:flex;gap:4px;justify-content:center}
.Problem140-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem140-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem140-th{color:var(--text-dim);font-weight:600}
.Problem140-td{min-width:70px;text-align:center;font-family:monospace}
.Problem140-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem140-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem140-cap 9s infinite}
@keyframes Problem140-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem140-wrap *{animation:none !important}.Problem140-cap span:first-child{opacity:1}}
@keyframes Problem140-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem140-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem140-go{display:inline-block;animation:Problem140-slide 3s ease-in-out infinite}.Problem140-out{animation:Problem140-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem140-goal">Every sentence from dictionary word splits</div>
      <div className="Problem140-row"><span className="Problem140-box">applepen | apple, pen</span><span className="Problem140-arrow Problem140-go">→</span><span className="Problem140-box Problem140-out">2 sentences</span></div>
      <div className="Problem140-cap"><span style={{ animationDelay: '0s' }}>Find prefixes that are words</span><span style={{ animationDelay: '3s' }}>Recurse on the rest of the string</span><span style={{ animationDelay: '6s' }}>Join each full split with spaces</span></div>
    </div>
  );
}
