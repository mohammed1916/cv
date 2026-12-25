export default function OverviewVisual() {
  return (
    <div className="Problem127-wrap" role="img" aria-label="Shortest word-change chain length">
      <style>{`
.Problem127-wrap{display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;color:var(--text);font-size:13px}
.Problem127-goal{font-weight:600;text-align:center;max-width:520px}
.Problem127-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center}
.Problem127-cell,.Problem127-box{min-width:34px;height:34px;padding:0 8px;display:inline-grid;place-items:center;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace;box-sizing:border-box}
.Problem127-box{min-width:90px}
.Problem127-arrow{color:var(--text-dim)}
.Problem127-grid{display:flex;flex-direction:column;gap:4px}
.Problem127-gr{display:flex;gap:4px;justify-content:center}
.Problem127-tbl{display:flex;flex-direction:column;gap:4px;font-size:12px}
.Problem127-tr{display:flex;gap:6px;border-radius:6px;padding:2px 4px}
.Problem127-th{color:var(--text-dim);font-weight:600}
.Problem127-td{min-width:70px;text-align:center;font-family:monospace}
.Problem127-cap{position:relative;min-height:22px;width:100%;text-align:center;color:var(--text-dim)}
.Problem127-cap span{position:absolute;left:0;right:0;top:0;opacity:0;animation:Problem127-cap 9s infinite}
@keyframes Problem127-cap{0%{opacity:0}5%{opacity:1}30%{opacity:1}36%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.Problem127-wrap *{animation:none !important}.Problem127-cap span:first-child{opacity:1}}
@keyframes Problem127-slide{0%{transform:translateX(-6px);opacity:.3}50%{transform:translateX(6px);opacity:1}100%{transform:translateX(-6px);opacity:.3}}@keyframes Problem127-reveal{0%,45%{opacity:.15}60%,100%{opacity:1}}.Problem127-go{display:inline-block;animation:Problem127-slide 3s ease-in-out infinite}.Problem127-out{animation:Problem127-reveal 6s ease-in-out infinite}`}</style>
      <div className="Problem127-goal">Shortest word-change chain length</div>
      <div className="Problem127-row"><span className="Problem127-box">begin, end, word list</span><span className="Problem127-arrow Problem127-go">→</span><span className="Problem127-box Problem127-out">length</span></div>
      <div className="Problem127-cap"><span style={{ animationDelay: '0s' }}>Try each one-letter change</span><span style={{ animationDelay: '3s' }}>Visit words by levels</span><span style={{ animationDelay: '6s' }}>Stop when the end word appears</span></div>
    </div>
  );
}
