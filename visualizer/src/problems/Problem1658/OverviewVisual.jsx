// Overview visual for 1658: removing from the ends is the same as keeping one middle window whose sum is total - x.
const CSS = `.p1658-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1658-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1658-cap>span{grid-area:1/1;animation:p1658-k1 12s infinite}
.p1658-cap>span:nth-child(2){animation-name:p1658-k2}
.p1658-cap>span:nth-child(3){animation-name:p1658-k3}
.p1658-win{animation:p1658-win 12s infinite}
.p1658-cut{animation:p1658-k3 12s infinite}
.p1658-cell{fill:var(--surface2);stroke:var(--border)}
.p1658-gone{fill:none;stroke:var(--border);stroke-dasharray:3 3}
@keyframes p1658-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1658-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1658-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1658-win{0%,30%{transform:translateX(0)}33%,63%{transform:translateX(0)}66%,100%{transform:translateX(0)}}
@media (prefers-reduced-motion: reduce){.p1658-wrap *{animation:none!important}.p1658-cap>span:nth-child(n+2){opacity:0}.p1658-cap>span:first-child{opacity:1}.p1658-cut{opacity:1}}`

const vals = [2, 6, 1, 3, 2]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1658-wrap">
        <svg viewBox="0 0 320 150" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Remove values from both ends; the kept middle window must sum to total minus x">
          {vals.map((v, i) => (
            <g key={i}>
              <rect className={i === 1 || i === 2 ? 'p1658-cell' : 'p1658-gone'} x={16 + i * 58} y="44" width="48" height="36" rx="6" />
              <text x={40 + i * 58} y="68" textAnchor="middle" fontSize="14" fill={i === 1 || i === 2 ? 'var(--text)' : 'var(--text-dim)'}>{v}</text>
            </g>
          ))}
          <rect className="p1658-win" x="70" y="38" width="108" height="48" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
          <text x="160" y="24" textAnchor="middle" fontSize="11" fill="var(--text-dim)">kept middle window: 6 + 1 = 7 = total 14 - x 7</text>
          <text className="p1658-cut" x="160" y="112" textAnchor="middle" fontSize="11" fill="var(--primary)">removed: left 2, right 3 and 2 = 3 operations</text>
          <text x="160" y="132" textAnchor="middle" fontSize="10" fill="var(--text-dim)">the shortest removal is the longest valid middle window</text>
        </svg>
        <div className="p1658-cap">
          <span>Every removal from the ends leaves one contiguous middle part in the array</span>
          <span>So find the longest middle window whose sum equals total minus x, sliding a left and right pointer</span>
          <span>The answer is the number of values outside that window, here 5 minus 2 = 3</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: the fewest end removals that sum exactly to x.</div>
      </div>
    </>
  )
}
