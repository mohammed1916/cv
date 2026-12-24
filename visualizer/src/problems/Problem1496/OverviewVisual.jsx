// Overview visual for 1496: walk on a grid and flag the first point visited twice.
const CSS = `.p1496-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1496-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1496-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1496-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1496-a{opacity:1;animation:p1496-ka 9s infinite}
.p1496-b{opacity:0;animation:p1496-kb 9s infinite}
.p1496-c{opacity:0;animation:p1496-kc 9s infinite}
.p1496-walker{animation:p1496-walk 9s infinite}
.p1496-hit{opacity:0;animation:p1496-kc 9s infinite}
@keyframes p1496-walk{0%,8%{transform:translate(0px,0px)}20%,30%{transform:translate(0px,-50px)}40%,50%{transform:translate(50px,-50px)}60%,66%{transform:translate(50px,0px)}76%,100%{transform:translate(0px,0px)}}
@keyframes p1496-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1496-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1496-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1496-wrap *{animation:none!important}.p1496-b,.p1496-c,.p1496-hit{opacity:0!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1496-wrap">
        <svg viewBox="0 0 220 150" width="100%" style={{ maxWidth: 280 }} role="img" aria-label="Grid walk that returns to the origin">
          <polyline points="80,110 80,60 130,60 130,110 80,110" fill="none" stroke="var(--border)" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="80" cy="60" r="5" fill="var(--surface2)" stroke="var(--border)" />
          <circle cx="130" cy="60" r="5" fill="var(--surface2)" stroke="var(--border)" />
          <circle cx="130" cy="110" r="5" fill="var(--surface2)" stroke="var(--border)" />
          <circle className="p1496-hit" cx="80" cy="110" r="11" fill="none" stroke="#dc2626" strokeWidth="3" />
          <circle cx="80" cy="110" r="5" fill="var(--text)" />
          <circle className="p1496-walker" cx="80" cy="110" r="7" fill="var(--primary)" />
          <text x="62" y="128" fill="var(--text-dim)" fontSize="11">(0,0)</text>
          <text x="20" y="20" fill="var(--text-dim)" fontSize="11">Moves: N, E, S, then W</text>
        </svg>
        <div className="p1496-cap">
          <span className="p1496-a">Start at (0,0) and mark it as visited</span>
          <span className="p1496-b">N, E and S reach fresh points (0,1), (1,1) and (1,0)</span>
          <span className="p1496-c">W lands on (0,0) again: already visited, so the path crosses itself</span>
        </div>
        <div className="p1496-goal">Goal: decide whether any position is visited twice.</div>
      </div>
    </>
  )
}
