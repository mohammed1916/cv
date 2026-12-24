// Overview visual: sort the values, mark the lower median, measure each value's distance from it, keep the k farthest.
const CSS = `.p1471-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1471-cap{color:var(--text-dim);font-size:12px;text-align:center;min-height:18px}
.p1471-goal{color:var(--primary);font-size:12px;text-align:center}
.p1471-stage{animation:p1471-show 10s linear infinite;opacity:0}
.p1471-s1{animation-delay:0s}.p1471-s2{animation-delay:2s}.p1471-s3{animation-delay:4s}.p1471-s4{animation-delay:6s}
.p1471-bar{transform-box:fill-box;transform-origin:left center;animation:p1471-grow 10s ease-out infinite}
.p1471-take{animation:p1471-take 10s ease-in-out infinite;opacity:.25}
@keyframes p1471-show{0%{opacity:0}4%,22%{opacity:1}26%,100%{opacity:0}}
@keyframes p1471-grow{0%,20%{transform:scaleX(0)}34%,100%{transform:scaleX(1)}}
@keyframes p1471-take{0%,66%{opacity:.25}72%,96%{opacity:1}100%{opacity:.25}}
@media (prefers-reduced-motion: reduce){.p1471-stage,.p1471-bar,.p1471-take{animation:none!important;opacity:1!important;transform:none!important}}`

const values = [6, 1, 9, 3, 7]
const sorted = [1, 3, 6, 7, 9]
const dist = [
  { v: 1, d: 5 }, { v: 9, d: 3 }, { v: 3, d: 3 }, { v: 7, d: 1 }, { v: 6, d: 0 },
]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1471-wrap">
        <svg viewBox="0 0 360 200" width="100%" style={{ maxWidth: 360 }} role="img" aria-label="Sorted values, lower median, distance bars and the two strongest picks">
          <g className="p1471-stage p1471-s1">
            {values.map((v, i) => (
              <g key={'a' + i} transform={`translate(${20 + i * 66},20)`}>
                <rect width="50" height="30" rx="6" fill="var(--surface2)" stroke="var(--border)" />
                <text x="25" y="20" textAnchor="middle" fill="var(--text)" fontSize="13">{v}</text>
              </g>
            ))}
            <text x="180" y="72" textAnchor="middle" fill="var(--text-dim)" fontSize="11">unsorted values</text>
          </g>
          <g className="p1471-stage p1471-s2">
            {sorted.map((v, i) => (
              <g key={'b' + i} transform={`translate(${20 + i * 66},20)`}>
                <rect width="50" height="30" rx="6" fill={i === 2 ? 'color-mix(in srgb, var(--primary) 22%, transparent)' : 'var(--surface2)'} stroke={i === 2 ? 'var(--primary)' : 'var(--border)'} />
                <text x="25" y="20" textAnchor="middle" fill="var(--text)" fontSize="13">{v}</text>
              </g>
            ))}
            <text x="20" y="72" fill="var(--primary)" fontSize="11">lower median = position 2 (value 6)</text>
          </g>
          <g className="p1471-stage p1471-s3">
            {dist.map((r, i) => (
              <g key={'c' + i} transform={`translate(10,${84 + i * 22})`}>
                <text x="0" y="14" fill="var(--text)" fontSize="11">{r.v}</text>
                <rect className="p1471-bar" x="30" y="3" width={r.d * 30} height="12" rx="3" fill="var(--primary)" opacity=".7" />
                <text x={36 + r.d * 30} y="14" fill="var(--text-dim)" fontSize="10">distance {r.d}</text>
              </g>
            ))}
          </g>
          <g className="p1471-stage p1471-s4">
            <text x="180" y="96" textAnchor="middle" fill="var(--text-dim)" fontSize="11">k = 2: take the top two in strength order</text>
            <g className="p1471-take" transform="translate(70,110)">
              <rect width="60" height="34" rx="6" fill="color-mix(in srgb, var(--primary) 22%, transparent)" stroke="var(--primary)" />
              <text x="30" y="22" textAnchor="middle" fill="var(--text)" fontSize="14">1</text>
            </g>
            <g className="p1471-take" transform="translate(150,110)">
              <rect width="60" height="34" rx="6" fill="color-mix(in srgb, var(--primary) 22%, transparent)" stroke="var(--primary)" />
              <text x="30" y="22" textAnchor="middle" fill="var(--text)" fontSize="14">9</text>
            </g>
            <text x="180" y="168" textAnchor="middle" fill="var(--text-dim)" fontSize="11">9 and 3 tie at distance 3, so the larger 9 ranks first</text>
          </g>
        </svg>
        <div className="p1471-cap">Sort, find the middle, measure distance, keep the largest distances</div>
        <div className="p1471-goal">Goal: the k values farthest from the median, ties to the larger value</div>
      </div>
    </>
  )
}
