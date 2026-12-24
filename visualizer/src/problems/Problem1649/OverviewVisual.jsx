// Overview visual for 1649: each insert costs the smaller of the values below and above it.
const CSS = `.p1649-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1649-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1649-cap>span{grid-area:1/1;animation:p1649-k1 9s infinite}
.p1649-cap>span:nth-child(2){animation-name:p1649-k2}
.p1649-cap>span:nth-child(3){animation-name:p1649-k3}
.p1649-s{animation:p1649-k1 9s infinite}
.p1649-s2{animation:p1649-k2 9s infinite}
.p1649-tok{animation:p1649-drop 9s infinite}
.p1649-cost{font-weight:600;fill:var(--primary)}
@keyframes p1649-k1{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1649-k2{0%,32%{opacity:0}36%,62%{opacity:1}66%,100%{opacity:0}}
@keyframes p1649-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1649-drop{0%{transform:translateY(-14px);opacity:0}8%,30%{transform:translateY(0);opacity:1}34%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1649-wrap *{animation:none!important}.p1649-s2,.p1649-cap>span:nth-child(2),.p1649-cap>span:nth-child(3){opacity:0}.p1649-cap>span:first-child{opacity:1}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1649-wrap">
        <svg viewBox="0 0 330 120" width="100%" style={{ maxWidth: 360 }} role="img" aria-label="Insert values into a sorted array and charge the smaller side count">
          {/* state 1: insert 2 into [1, 5]; one value below, one above */}
          <g className="p1649-s">
            <rect x="60" y="50" width="34" height="34" rx="6" fill="var(--surface2)" stroke="var(--border)" />
            <text x="77" y="72" textAnchor="middle" fill="var(--text)">1</text>
            <rect x="140" y="50" width="34" height="34" rx="6" fill="var(--surface2)" stroke="var(--border)" />
            <text x="157" y="72" textAnchor="middle" fill="var(--text)">5</text>
            <text x="77" y="42" textAnchor="middle" fill="var(--text-dim)" fontSize="10">below: 1</text>
            <text x="157" y="42" textAnchor="middle" fill="var(--text-dim)" fontSize="10">above: 1</text>
            <text x="110" y="106" textAnchor="middle" className="p1649-cost" fontSize="12">cost = min(1, 1) = 1</text>
          </g>
          {/* state 2: insert 6 at the far right of [1, 2, 5] */}
          <g className="p1649-s2">
            <rect x="30" y="50" width="34" height="34" rx="6" fill="var(--surface2)" stroke="var(--border)" />
            <text x="47" y="72" textAnchor="middle" fill="var(--text)">1</text>
            <rect x="70" y="50" width="34" height="34" rx="6" fill="var(--surface2)" stroke="var(--border)" />
            <text x="87" y="72" textAnchor="middle" fill="var(--text)">2</text>
            <rect x="110" y="50" width="34" height="34" rx="6" fill="var(--surface2)" stroke="var(--border)" />
            <text x="127" y="72" textAnchor="middle" fill="var(--text)">5</text>
            <rect x="180" y="50" width="34" height="34" rx="6" fill="var(--primary)" fillOpacity="0.25" stroke="var(--primary)" />
            <text x="197" y="72" textAnchor="middle" fill="var(--text)">6</text>
            <text x="197" y="42" textAnchor="middle" fill="var(--text-dim)" fontSize="10">below: 3, above: 0</text>
            <text x="110" y="106" textAnchor="middle" className="p1649-cost" fontSize="12">cost = min(3, 0) = 0</text>
          </g>
          <rect className="p1649-tok" x="0" y="0" width="0" height="0" />
          <text x="160" y="18" textAnchor="middle" fill="var(--text-dim)" fontSize="11">sorted array grows one insert at a time</text>
        </svg>
        <div className="p1649-cap">
          <span>Insert 2 into [1, 5]: count the values below and above, pay the smaller</span>
          <span>Insert 6 at the end: nothing above it, so it costs 0</span>
          <span>Add every insert's cost to get the total answer</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: total cost of building the array in the given order.</div>
      </div>
    </>
  )
}
