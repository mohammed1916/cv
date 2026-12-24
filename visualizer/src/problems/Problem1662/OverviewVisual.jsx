// Overview visual for 1662: two cursors walk the pieces of two arrays one character at a time and must spell the same text.
const CSS = `.p1662-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1662-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1662-cap>span{grid-area:1/1;animation:p1662-k1 12s infinite}
.p1662-cap>span:nth-child(2){animation-name:p1662-k2}
.p1662-cap>span:nth-child(3){animation-name:p1662-k3}
.p1662-curA{animation:p1662-a 12s infinite}
.p1662-curB{animation:p1662-b 12s infinite}
.p1662-chip{fill:var(--surface2);stroke:var(--border)}
.p1662-now{fill:var(--primary);fill-opacity:0.3;stroke:var(--primary)}
@keyframes p1662-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1662-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1662-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1662-a{0%,30%{transform:translate(0,0)}33%,63%{transform:translate(70px,0)}66%,100%{transform:translate(70px,0)}}
@keyframes p1662-b{0%,30%{transform:translate(0,0)}33%,63%{transform:translate(0,0)}66%,100%{transform:translate(0,0)}}
@media (prefers-reduced-motion: reduce){.p1662-wrap *{animation:none!important}.p1662-cap>span:nth-child(n+2){opacity:0}.p1662-cap>span:first-child{opacity:1}}`

const left = ['ab', 'c']
const right = ['a', 'bc']

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1662-wrap">
        <svg viewBox="0 0 320 150" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Two cursors read the pieces of two arrays and compare the characters they spell">
          <text x="10" y="30" fontSize="11" fill="var(--text-dim)">array 1</text>
          {left.map((s, i) => (
            <g key={`l${i}`}>
              <rect className="p1662-chip" x={70 + i * 70} y="14" width="60" height="26" rx="5" />
              <text x={100 + i * 70} y="31" textAnchor="middle" fontSize="12" fill="var(--text)">{s}</text>
            </g>
          ))}
          <text x="10" y="80" fontSize="11" fill="var(--text-dim)">array 2</text>
          {right.map((s, i) => (
            <g key={`r${i}`}>
              <rect className="p1662-chip" x={70 + i * 70} y="64" width="60" height="26" rx="5" />
              <text x={100 + i * 70} y="81" textAnchor="middle" fontSize="12" fill="var(--text)">{s}</text>
            </g>
          ))}
          <rect className="p1662-now p1662-curA" x="66" y="10" width="28" height="34" rx="4" />
          <rect className="p1662-now p1662-curB" x="66" y="60" width="28" height="34" rx="4" />
          <text x="160" y="118" textAnchor="middle" fontSize="11" fill="var(--primary)">a = a, then b = b, then c = c: same text, so equal</text>
          <text x="160" y="140" textAnchor="middle" fontSize="10" fill="var(--text-dim)">pieces of different sizes, so the cursors cross piece boundaries</text>
        </svg>
        <div className="p1662-cap">
          <span>Start both cursors at the first piece of each array, first character</span>
          <span>Compare the next character from each side; the chunk boundaries do not need to line up</span>
          <span>If every character matches and both arrays end together, the arrays spell the same string</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: true only when the joined strings are identical.</div>
      </div>
    </>
  )
}
