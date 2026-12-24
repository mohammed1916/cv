// Overview visual for 1668: slide the word along the sequence; each match extends a run, a miss resets it.
const CSS = `.p1668-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1668-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1668-cap>span{grid-area:1/1;animation:p1668-k1 12s infinite}
.p1668-cap>span:nth-child(2){animation-name:p1668-k2}
.p1668-cap>span:nth-child(3){animation-name:p1668-k3}
.p1668-win{animation:p1668-win 12s infinite}
.p1668-cell{fill:var(--surface2);stroke:var(--border)}
.p1668-run{animation:p1668-run 12s infinite}
.p1668-hit{fill:var(--primary);fill-opacity:0.3;stroke:var(--primary)}
@keyframes p1668-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1668-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1668-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1668-win{0%,30%{transform:translateX(0)}33%,63%{transform:translateX(88px)}66%,100%{transform:translateX(176px)}}
@keyframes p1668-run{0%,30%{opacity:0.3}33%,63%{opacity:1}66%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.p1668-wrap *{animation:none!important}.p1668-cap>span:nth-child(n+2){opacity:0}.p1668-cap>span:first-child{opacity:1}.p1668-win{transform:translateX(176px)}}`

const seq = ['a', 'b', 'a', 'b', 'c', 'a', 'b']
const word = 'ab'

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1668-wrap">
        <svg viewBox="0 0 330 150" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Slide the word along the sequence, counting back-to-back copies while they keep matching">
          {seq.map((ch, i) => (
            <g key={i}>
              <rect className={i < 4 ? 'p1668-hit' : 'p1668-cell'} x={12 + i * 44} y="40" width="36" height="36" rx="6" />
              <text x={30 + i * 44} y="64" textAnchor="middle" fontSize="14" fill="var(--text)">{ch}</text>
            </g>
          ))}
          <rect className="p1668-win" x="10" y="34" width="88" height="48" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
          <text x="20" y="100" fontSize="11" fill="var(--text-dim)">word = {word}</text>
          <text className="p1668-run" x="160" y="122" textAnchor="middle" fontSize="12" fill="var(--primary)">run of copies: 1, then 2 (abab)</text>
          <text x="160" y="142" textAnchor="middle" fontSize="10" fill="var(--text-dim)">the next window ends at c, so the run stops</text>
        </svg>
        <div className="p1668-cap">
          <span>Test whether the word appears at position 0 of the sequence; it does, so the count is 1</span>
          <span>Jump forward by the word's length and test again; it matches, so the run grows to 2</span>
          <span>The next window fails, so the answer is the longest run seen: 2 copies</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: the most back-to-back copies of the word that fit in the sequence.</div>
      </div>
    </>
  )
}
