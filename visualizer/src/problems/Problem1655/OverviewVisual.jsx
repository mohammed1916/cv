// Overview visual for 1655: each distinct value can serve one customer group whose demand fits its count; track served groups as a bitmask.
const CSS = `.p1655-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1655-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1655-cap>span{grid-area:1/1;animation:p1655-k1 12s infinite}
.p1655-cap>span:nth-child(2){animation-name:p1655-k2}
.p1655-cap>span:nth-child(3){animation-name:p1655-k3}
.p1655-g1{animation:p1655-g1 12s infinite}
.p1655-g2{animation:p1655-g2 12s infinite}
.p1655-bit1{animation:p1655-k2 12s infinite}
.p1655-bit2{animation:p1655-k3 12s infinite}
.p1655-bin{fill:var(--surface2);stroke:var(--border)}
.p1655-dot{fill:var(--text-dim)}
.p1655-grp{fill:var(--primary);fill-opacity:0.2;stroke:var(--primary)}
@keyframes p1655-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1655-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1655-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1655-g1{0%,30%{transform:translate(0,0)}33%,100%{transform:translate(12px,36px)}}
@keyframes p1655-g2{0%,32%{transform:translate(0,0)}36%,100%{transform:translate(-72px,36px)}}
@media (prefers-reduced-motion: reduce){.p1655-wrap *{animation:none!important}.p1655-cap>span:nth-child(n+2){opacity:0}.p1655-cap>span:first-child{opacity:1}.p1655-g1{transform:translate(12px,36px)}.p1655-g2{transform:translate(-72px,36px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1655-wrap">
        <svg viewBox="0 0 320 150" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Customer groups are matched to distinct values with enough copies; served groups form a bitmask">
          {[['value X', 3, 60], ['value Y', 2, 160], ['value Z', 1, 260]].map(([name, count, x]) => (
            <g key={name}>
              <rect className="p1655-bin" x={x - 36} y="80" width="72" height="50" rx="8" />
              <text x={x} y="98" textAnchor="middle" fontSize="10" fill="var(--text-dim)">{name}</text>
              {Array.from({ length: count }, (_, k) => (
                <circle key={k} className="p1655-dot" cx={x - 18 + k * 18} cy="116" r="5" />
              ))}
            </g>
          ))}
          <g className="p1655-g1">
            <rect className="p1655-grp" x="16" y="16" width="64" height="26" rx="6" />
            <text x="48" y="33" textAnchor="middle" fontSize="11" fill="var(--text)">group needs 2</text>
          </g>
          <g className="p1655-g2">
            <rect className="p1655-grp" x="200" y="16" width="64" height="26" rx="6" />
            <text x="232" y="33" textAnchor="middle" fontSize="11" fill="var(--text)">group needs 1</text>
          </g>
          <text className="p1655-bit1" x="160" y="146" textAnchor="middle" fontSize="11" fill="var(--primary)">served mask: 01 (first group served)</text>
          <text className="p1655-bit2" x="160" y="146" textAnchor="middle" fontSize="11" fill="var(--primary)">served mask: 11 (both groups served)</text>
        </svg>
        <div className="p1655-cap">
          <span>Give the group that needs 2 a value with at least 2 copies; that value's copies are used up</span>
          <span>Give the group that needs 1 a different value; the bitmask records which groups are served</span>
          <span>Goal: every group served by a distinct value, checked over all bitmask states with DP</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Each value is used for at most one group.</div>
      </div>
    </>
  )
}
