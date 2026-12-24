// Overview visual for 1664: removing index i shifts later values parity; compare even and odd running sums in O(1) per index.
const CSS = `.p1664-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1664-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1664-cap>span{grid-area:1/1;animation:p1664-k1 12s infinite}
.p1664-cap>span:nth-child(2){animation-name:p1664-k2}
.p1664-cap>span:nth-child(3){animation-name:p1664-k3}
.p1664-mark{animation:p1664-mark 12s infinite}
.p1664-ok{animation:p1664-k3 12s infinite}
.p1664-cell{fill:var(--surface2);stroke:var(--border)}
.p1664-gone{fill:none;stroke:var(--text-dim);stroke-dasharray:3 3}
.p1664-hi{fill:var(--primary);fill-opacity:0.3;stroke:var(--primary)}
@keyframes p1664-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1664-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1664-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1664-mark{0%,10%{transform:translateX(0)}22%,32%{transform:translateX(56px)}44%,54%{transform:translateX(112px)}66%,100%{transform:translateX(168px)}}
@media (prefers-reduced-motion: reduce){.p1664-wrap *{animation:none!important}.p1664-cap>span:nth-child(n+2){opacity:0}.p1664-cap>span:first-child{opacity:1}.p1664-ok{opacity:1}}`

const vals = [2, 1, 6, 4]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1664-wrap">
        <svg viewBox="0 0 320 150" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Remove one index and compare even-position and odd-position sums of what remains">
          {vals.map((v, i) => (
            <g key={i}>
              <rect className="p1664-cell" x={20 + i * 70} y="50" width="56" height="40" rx="6" />
              <text x={48 + i * 70} y="76" textAnchor="middle" fontSize="14" fill="var(--text)">{v}</text>
              <text x={48 + i * 70} y="106" textAnchor="middle" fontSize="10" fill="var(--text-dim)">index {i}</text>
            </g>
          ))}
          <path className="p1664-mark" d="M 48 30 L 48 40" stroke="var(--primary)" strokeWidth="2" />
          <text className="p1664-ok" x="160" y="24" textAnchor="middle" fontSize="11" fill="var(--primary)">removing index 1: 2, 6, 4 -&gt; even sum 2 + 4 = 6, odd sum 6</text>
          <text x="160" y="134" textAnchor="middle" fontSize="11" fill="var(--text-dim)">even sum and odd sum match, so this removal is fair</text>
        </svg>
        <div className="p1664-cap">
          <span>Prefix sums for even and odd positions tell the totals left of each index</span>
          <span>Removing one index flips parity for everything after it, so the right side uses swapped sums</span>
          <span>Count every index where the adjusted even and odd sums end up equal</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: how many single removals leave a fair array.</div>
      </div>
    </>
  )
}
