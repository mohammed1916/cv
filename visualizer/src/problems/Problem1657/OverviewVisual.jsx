// Overview visual for 1657: two words are "close" when they use the same letters and the same multiset of letter counts.
const CSS = `.p1657-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1657-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1657-cap>span{grid-area:1/1;animation:p1657-k1 12s infinite}
.p1657-cap>span:nth-child(2){animation-name:p1657-k2}
.p1657-cap>span:nth-child(3){animation-name:p1657-k3}
.p1657-s1{animation:p1657-k1 12s infinite}
.p1657-s2{animation:p1657-k2 12s infinite}
.p1657-s3{animation:p1657-k3 12s infinite}
.p1657-bar{fill:var(--surface2);stroke:var(--border)}
.p1657-ok{fill:var(--primary);fill-opacity:0.35;stroke:var(--primary)}
@keyframes p1657-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1657-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1657-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.p1657-wrap *{animation:none!important}.p1657-cap>span:nth-child(n+2){opacity:0}.p1657-cap>span:first-child{opacity:1}.p1657-s2,.p1657-s3{opacity:1}.p1657-s1{opacity:1}}`

// letter: count in word1, count in word2
const rows = [['a', 3, 1], ['b', 2, 2], ['c', 1, 3]]
const bx = (n) => n * 18

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1657-wrap">
        <svg viewBox="0 0 320 160" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Compare letter counts of two words: same letters and same count multiset">
          <text x="60" y="14" textAnchor="middle" fontSize="11" fill="var(--text-dim)">word 1</text>
          <text x="210" y="14" textAnchor="middle" fontSize="11" fill="var(--text-dim)">word 2</text>
          {rows.map(([ch, c1, c2], i) => (
            <g key={ch}>
              <text x="8" y={34 + i * 30} fontSize="12" fill="var(--text)">{ch}</text>
              <rect className="p1657-bar" x="20" y={24 + i * 30} width={bx(c1)} height="16" rx="3" />
              <text x={24 + bx(c1)} y={36 + i * 30} fontSize="10" fill="var(--text-dim)">{c1}</text>
              <rect className="p1657-bar" x="160" y={24 + i * 30} width={bx(c2)} height="16" rx="3" />
              <text x={164 + bx(c2)} y={36 + i * 30} fontSize="10" fill="var(--text-dim)">{c2}</text>
            </g>
          ))}
          <g className="p1657-s2">
            <text x="160" y="124" textAnchor="middle" fontSize="11" fill="var(--primary)">same letter set: a, b, c</text>
          </g>
          <g className="p1657-s3">
            <text x="160" y="142" textAnchor="middle" fontSize="11" fill="var(--primary)">sorted counts 3, 2, 1 match, so the words are close</text>
          </g>
          <text className="p1657-s1" x="160" y="124" textAnchor="middle" fontSize="11" fill="var(--text-dim)">letters on each side are compared one by one</text>
        </svg>
        <div className="p1657-cap">
          <span>Check each side has the same set of distinct letters; a missing letter fails at once</span>
          <span>Both words use a, b and c, so the letter sets match</span>
          <span>Sort the count lists: 3, 2, 1 on both sides, so counts can be rearranged into place</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: true when the two words are reachable by swapping letters and positions.</div>
      </div>
    </>
  )
}
