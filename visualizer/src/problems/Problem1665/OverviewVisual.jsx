// Overview visual for 1665: sort tasks by slack (minimum minus actual, largest first); the energy needed is the running requirement walked backwards.
const CSS = `.p1665-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1665-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1665-cap>span{grid-area:1/1;animation:p1665-k1 12s infinite}
.p1665-cap>span:nth-child(2){animation-name:p1665-k2}
.p1665-cap>span:nth-child(3){animation-name:p1665-k3}
.p1665-fill{animation:p1665-fill 12s infinite;transform-box:fill-box;transform-origin:bottom}
.p1665-t1{animation:p1665-k1 12s infinite}
.p1665-t2{animation:p1665-k2 12s infinite}
.p1665-t3{animation:p1665-k3 12s infinite}
.p1665-bar{fill:var(--surface2);stroke:var(--border)}
.p1665-pick{fill:var(--primary);fill-opacity:0.3;stroke:var(--primary)}
@keyframes p1665-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1665-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1665-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1665-fill{0%,30%{transform:scaleY(1)}33%,63%{transform:scaleY(0.5)}66%,100%{transform:scaleY(0.25)}}
@media (prefers-reduced-motion: reduce){.p1665-wrap *{animation:none!important}.p1665-cap>span:nth-child(n+2){opacity:0}.p1665-cap>span:first-child{opacity:1}.p1665-fill{transform:scaleY(0.25)}.p1665-t2,.p1665-t3{opacity:1}}`

// [actual, minimum] sorted by slack = minimum - actual, largest first
const tasks = [[4, 8], [2, 4], [1, 2]]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1665-wrap">
        <svg viewBox="0 0 320 170" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Energy bar drains as tasks run, tasks ordered by slack from largest to smallest">
          <rect className="p1665-bar" x="20" y="20" width="36" height="120" rx="6" />
          <rect className="p1665-fill" x="20" y="20" width="36" height="120" rx="6" fill="var(--primary)" fillOpacity="0.5" />
          <text x="38" y="158" textAnchor="middle" fontSize="10" fill="var(--text-dim)">energy</text>
          {tasks.map(([actual, minimum], i) => (
            <g key={i} className={i === 0 ? 'p1665-t1' : i === 1 ? 'p1665-t2' : 'p1665-t3'}>
              <rect className="p1665-pick" x="80" y={22 + i * 46} width="200" height="38" rx="6" />
              <text x="180" y={45 + i * 46} textAnchor="middle" fontSize="11" fill="var(--text)">
                {`actual ${actual}, minimum ${minimum}, slack ${minimum - actual}`}
              </text>
            </g>
          ))}
          <text x="180" y="162" textAnchor="middle" fontSize="11" fill="var(--text-dim)">run the largest slack first: need 8, spend 4, then need 4...</text>
        </svg>
        <div className="p1665-cap">
          <span>Sort the tasks by slack, minimum minus actual, from largest to smallest</span>
          <span>Each task needs its minimum energy to start, then uses its actual energy</span>
          <span>Track the energy needed at the start; the answer is the initial energy that covers every step</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: the least starting energy that finishes every task.</div>
      </div>
    </>
  )
}
