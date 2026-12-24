// Overview visual for 1497: bucket values by remainder mod k, then pair bucket r with bucket k - r.
const CSS = `.p1497-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1497-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1497-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1497-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1497-a{opacity:1;animation:p1497-ka 9s infinite}
.p1497-b{opacity:0;animation:p1497-kb 9s infinite}
.p1497-c{opacity:0;animation:p1497-kc 9s infinite}
.p1497-link{opacity:0;animation:p1497-kb 9s infinite}
@keyframes p1497-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1497-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1497-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1497-wrap *{animation:none!important}.p1497-b,.p1497-c,.p1497-link{opacity:0!important}}`

const buckets = [
  { r: 0, vals: '3, 6' },
  { r: 1, vals: '1, 4' },
  { r: 2, vals: '2, 5' },
]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1497-wrap">
        <svg viewBox="0 0 330 130" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Three remainder buckets for k equal 3 with pairing lines">
          {buckets.map((b, i) => {
            const x = 20 + i * 106
            return (
              <g key={b.r}>
                <rect x={x} y={20} width={90} height={60} rx={8} fill="var(--surface2)" stroke="var(--border)" />
                <text x={x + 45} y={38} textAnchor="middle" fill="var(--text)" fontSize="12">remainder {b.r}</text>
                <text x={x + 45} y={58} textAnchor="middle" fill="var(--text-dim)" fontSize="11">{b.vals}</text>
                <text x={x + 45} y={72} textAnchor="middle" fill="var(--text-dim)" fontSize="11">count 2</text>
              </g>
            )
          })}
          <path className="p1497-link" d="M 150 95 Q 165 115 190 95" fill="none" stroke="var(--primary)" strokeWidth="2" />
          <text className="p1497-link" x="170" y="122" textAnchor="middle" fill="var(--primary)" fontSize="11">1 pairs with 2</text>
          <text x="20" y="104" fill="var(--text-dim)" fontSize="11">Each value is placed in the bucket of value mod 3.</text>
        </svg>
        <div className="p1497-cap">
          <span className="p1497-a">Put each value into the bucket of its remainder mod 3</span>
          <span className="p1497-b">Bucket 1 and bucket 2 match: 2 values each, so they pair off</span>
          <span className="p1497-c">Bucket 0 pairs with itself: its count 2 is even, so every value is matched</span>
        </div>
        <div className="p1497-goal">Goal: can every value be paired so each pair sums to a multiple of k?</div>
      </div>
    </>
  )
}
