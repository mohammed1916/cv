// Overview visual: cut both strings at one index, glue a prefix of one to the suffix of the other, and test for a palindrome. Own wording; loops and stops under reduced motion.
const CSS = `.p1616-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1616-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1616-t{fill:var(--text);font-size:14px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1616-d{fill:var(--text-dim);font-size:11px;text-anchor:start}
.p1616-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1616-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:2}
.p1616-cut{stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3}
.p1616-k{opacity:0}
.p1616-k1{animation:p1616-a 8s linear infinite}
.p1616-k2{animation:p1616-b 8s linear infinite}
.p1616-k3{animation:p1616-c 8s linear infinite}
.p1616-k4{animation:p1616-d 8s linear infinite}
.p1616-caps{display:grid;min-height:40px;text-align:center}
.p1616-cap{grid-area:1/1;font-size:12px}
.p1616-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1616-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1616-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1616-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1616-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1616-k{animation:none!important;opacity:0}.p1616-k4{opacity:1}}`

const a = 'abcxy'
const b = 'yxcba'
const cut = 3
const cx = i => 40 + i * 52
const TOP = 30
const BOT = 80

// One string as a row of letter cells; cells in lit get the highlight.
function Row({ s, y, lit }) {
  return [...s].map((ch, i) => (
    <g key={`${y}-${i}`}>
      <rect x={cx(i) - 20} y={y} width="40" height="34" rx="5" className={lit(i) ? 'p1616-h' : 'p1616-n'} />
      <text x={cx(i)} y={y + 17} className="p1616-t">{ch}</text>
    </g>
  ))
}

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1616-wrap">
        <svg className="p1616-svg" viewBox="0 0 300 170" role="img" aria-label="Two strings cut at the same index with the pieces joined into one string">
          <text x="2" y={TOP + 17} className="p1616-d">a</text>
          <text x="2" y={BOT + 17} className="p1616-d">b</text>
          <Row s={a} y={TOP} lit={() => false} />
          <Row s={b} y={BOT} lit={() => false} />
          <line x1={cx(cut) - 26} y1={TOP - 6} x2={cx(cut) - 26} y2={BOT + 40} className="p1616-cut" />
          <g className="p1616-k p1616-k1">
            <Row s={a} y={TOP} lit={i => i < cut} />
            <text x="150" y="140" className="p1616-t">take a's first 3 letters: abc</text>
          </g>
          <g className="p1616-k p1616-k2">
            <Row s={b} y={BOT} lit={i => i >= cut} />
            <text x="150" y="140" className="p1616-t">take b's last 2 letters: ba</text>
          </g>
          <g className="p1616-k p1616-k3">
            <Row s="abcba" y={122} lit={() => false} />
            <text x="150" y="168" className="p1616-d" textAnchor="middle">abc + ba = abcba reads the same both ways</text>
          </g>
          <g className="p1616-k p1616-k4">
            <text x="150" y="140" className="p1616-t">palindrome found: answer true</text>
          </g>
        </svg>
        <div className="p1616-caps">
          <div className="p1616-cap p1616-k p1616-k1">Cut both strings at the same index and keep a's front piece.</div>
          <div className="p1616-cap p1616-k p1616-k2">Pair it with b's back piece, cut at the same place.</div>
          <div className="p1616-cap p1616-k p1616-k3">Check whether the joined string is a palindrome from both ends inward.</div>
          <div className="p1616-cap p1616-k p1616-k4">If it is, the answer is yes; the same test runs with the roles of a and b swapped.</div>
        </div>
        <div className="p1616-goal">Goal: find one cut where a front piece of one string plus a back piece of the other forms a palindrome.</div>
      </div>
    </>
  )
}
