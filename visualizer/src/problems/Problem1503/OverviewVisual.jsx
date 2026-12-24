// Overview visual for 1503: ants walk at speed 1 and turn at collisions, so each ant's fall time is its own distance to the nearer end in its direction.
const CSS = `.p1503-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1503-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1503-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1503-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1503-a{opacity:1;animation:p1503-ka 9s infinite}
.p1503-b{opacity:0;animation:p1503-kb 9s infinite}
.p1503-c{opacity:0;animation:p1503-kc 9s infinite}
.p1503-left{animation:p1503-left 9s infinite}
.p1503-right{animation:p1503-right 9s infinite}
@keyframes p1503-left{0%{transform:translateX(0)}40%,100%{transform:translateX(-120px)}}
@keyframes p1503-right{0%{transform:translateX(0)}80%,100%{transform:translateX(210px)}}
@keyframes p1503-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1503-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1503-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1503-wrap *{animation:none!important}.p1503-b,.p1503-c{opacity:0!important}.p1503-left,.p1503-right{transform:none!important}}`

export default function OverviewVisual() {
  // plank length 8, 30px per unit, left edge x = 20
  return (
    <>
      <style>{CSS}</style>
      <div className="p1503-wrap">
        <svg viewBox="0 0 330 120" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Plank of length 8 with one ant walking left from 4 and one walking right from 1">
          <rect x="20" y="40" width="260" height="12" rx="4" fill="var(--surface2)" stroke="var(--border)" />
          <text x="20" y="32" fill="var(--text-dim)" fontSize="10">0</text>
          <text x="280" y="32" textAnchor="end" fill="var(--text-dim)" fontSize="10">8</text>
          <g className="p1503-left"><circle cx="140" cy="46" r="8" fill="var(--primary)" /><text x="140" y="30" textAnchor="middle" fill="var(--text)" fontSize="10">left</text></g>
          <g className="p1503-right"><circle cx="50" cy="46" r="8" fill="#f59e0b" /><text x="50" y="72" textAnchor="middle" fill="var(--text)" fontSize="10">right</text></g>
          <text className="p1503-a" x="20" y="100" fill="var(--text)" fontSize="11">Left ant at 4 needs 4 time units to fall off the 0 end</text>
          <text className="p1503-b" x="20" y="100" fill="var(--text)" fontSize="11">Right ant at 1 needs 8 - 1 = 7 time units to fall off the 8 end</text>
          <text className="p1503-c" x="20" y="100" fill="var(--text)" fontSize="11">The last ant leaves at max(4, 7) = 7</text>
        </svg>
        <div className="p1503-cap">
          <span className="p1503-a">Left-walking ants fall off at 0 and take their position as time</span>
          <span className="p1503-b">Right-walking ants fall off at the far end and take length minus position</span>
          <span className="p1503-c">The answer is the largest of those times</span>
        </div>
        <div className="p1503-goal">Goal: the latest moment any ant reaches an end of the plank.</div>
      </div>
    </>
  )
}
