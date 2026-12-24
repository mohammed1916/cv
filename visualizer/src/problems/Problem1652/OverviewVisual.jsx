// Overview visual for 1652: each slot becomes the sum of the next (or previous) k neighbours on a ring.
const CSS = `.p1652-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1652-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1652-cap>span{grid-area:1/1;animation:p1652-k1 12s infinite}
.p1652-cap>span:nth-child(2){animation-name:p1652-k2}
.p1652-cap>span:nth-child(3){animation-name:p1652-k3}
.p1652-win{animation:p1652-win 12s infinite}
.p1652-out{animation:p1652-out 12s infinite}
.p1652-ring{fill:none;stroke:var(--border);stroke-width:2;stroke-dasharray:4 4}
@keyframes p1652-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1652-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1652-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1652-win{0%,30%{transform:translateX(0)}33%,63%{transform:translateX(72px)}66%,100%{transform:translateX(-72px)}}
@keyframes p1652-out{0%,30%{opacity:0.2}33%,63%{opacity:1}66%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.p1652-wrap *{animation:none!important}.p1652-cap>span:nth-child(n+2){opacity:0}.p1652-cap>span:first-child{opacity:1}}`

const vals = [3, 8, 2, 6]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1652-wrap">
        <svg viewBox="0 0 320 150" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Circular array; each slot receives the sum of a window of neighbours">
          <path className="p1652-ring" d="M 40 40 Q 160 4 280 40" />
          <text x="160" y="12" textAnchor="middle" fontSize="10" fill="var(--text-dim)">wraps around: last to first</text>
          {vals.map((v, i) => (
            <g key={i}>
              <rect x={22 + i * 72} y="48" width="52" height="34" rx="6" fill="var(--surface2)" stroke="var(--border)" />
              <text x={48 + i * 72} y="70" textAnchor="middle" fill="var(--text)">{v}</text>
              <text x={48 + i * 72} y="100" textAnchor="middle" fontSize="10" fill="var(--text-dim)">out {i === 0 ? 10 : i === 1 ? 8 : i === 2 ? 9 : 11}</text>
            </g>
          ))}
          <rect className="p1652-win" x="90" y="44" width="140" height="42" rx="8" fill="var(--primary)" fillOpacity="0.14" stroke="var(--primary)" />
          <text className="p1652-out" x="160" y="132" textAnchor="middle" fontSize="11" fill="var(--primary)">k = 2: sum the next two values</text>
        </svg>
        <div className="p1652-cap">
          <span>Slot 0 reads the next two neighbours, 8 and 2, and stores their sum 10</span>
          <span>The window slides on; slot 1 reads 2 and 6 and stores 8</span>
          <span>A negative k reads the previous neighbours instead; k = 0 stores zeros</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: write every slot's window sum without changing the input.</div>
      </div>
    </>
  )
}
