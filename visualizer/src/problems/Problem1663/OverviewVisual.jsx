// Overview visual for 1663: fill positions from the right with the largest letter that still leaves 1 per remaining position.
const CSS = `.p1663-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1663-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1663-cap>span{grid-area:1/1;animation:p1663-k1 12s infinite}
.p1663-cap>span:nth-child(2){animation-name:p1663-k2}
.p1663-cap>span:nth-child(3){animation-name:p1663-k3}
.p1663-z{animation:p1663-k1 12s infinite}
.p1663-a1{animation:p1663-k2 12s infinite}
.p1663-a2{animation:p1663-k3 12s infinite}
.p1663-slot{fill:var(--surface2);stroke:var(--border)}
.p1663-set{fill:var(--primary);fill-opacity:0.3;stroke:var(--primary)}
@keyframes p1663-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1663-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1663-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.p1663-wrap *{animation:none!important}.p1663-cap>span:nth-child(n+2){opacity:0}.p1663-cap>span:first-child{opacity:1}.p1663-a1,.p1663-a2{opacity:1}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1663-wrap">
        <svg viewBox="0 0 320 150" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Fill a fixed-length string from the right with the largest letter value that still leaves room">
          {[0, 1, 2].map(i => (
            <rect key={i} className="p1663-slot" x={40 + i * 72} y="30" width="60" height="50" rx="6" />
          ))}
          <text x="70" y="62" textAnchor="middle" fontSize="16" fill="var(--text-dim)">?</text>
          <text x="142" y="62" textAnchor="middle" fontSize="16" fill="var(--text-dim)">?</text>
          <text x="214" y="62" textAnchor="middle" fontSize="16" fill="var(--text-dim)">?</text>
          <g className="p1663-z">
            <rect className="p1663-set" x="184" y="30" width="60" height="50" rx="6" />
            <text x="214" y="62" textAnchor="middle" fontSize="16" fill="var(--text)">z</text>
            <text x="214" y="98" textAnchor="middle" fontSize="10" fill="var(--text-dim)">value 26</text>
          </g>
          <g className="p1663-a1">
            <rect className="p1663-set" x="112" y="30" width="60" height="50" rx="6" />
            <text x="142" y="62" textAnchor="middle" fontSize="16" fill="var(--text)">a</text>
            <text x="142" y="98" textAnchor="middle" fontSize="10" fill="var(--text-dim)">value 1</text>
          </g>
          <g className="p1663-a2">
            <rect className="p1663-set" x="40" y="30" width="60" height="50" rx="6" />
            <text x="70" y="62" textAnchor="middle" fontSize="16" fill="var(--text)">a</text>
            <text x="70" y="98" textAnchor="middle" fontSize="10" fill="var(--text-dim)">value 1</text>
          </g>
          <text x="160" y="130" textAnchor="middle" fontSize="11" fill="var(--text-dim)">total 26 + 1 + 1 = 28, length 3</text>
        </svg>
        <div className="p1663-cap">
          <span>Start from the last position and place the largest letter that still leaves 1 for each position left</span>
          <span>The positions before it each need at least 1, so the next picks are small letters</span>
          <span>Reading the result left to right gives the smallest string with that value</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: the lexicographically smallest string of the given length and value.</div>
      </div>
    </>
  )
}
