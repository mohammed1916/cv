// Overview visual for 1650: two walkers climb parent pointers, switch to the other start at the root, and meet at the LCA.
const CSS = `.p1650-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1650-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1650-cap>span{grid-area:1/1;animation:p1650-k1 10s infinite}
.p1650-cap>span:nth-child(2){animation-name:p1650-k2}
.p1650-cap>span:nth-child(3){animation-name:p1650-k3}
.p1650-pa{animation:p1650-pa 10s infinite}
.p1650-pb{animation:p1650-pb 10s infinite}
.p1650-edge{stroke:var(--border);stroke-width:2}
.p1650-lca{animation:p1650-glow 10s infinite}
@keyframes p1650-k1{0%,28%{opacity:1}32%,100%{opacity:0}}
@keyframes p1650-k2{0%,30%{opacity:0}34%,58%{opacity:1}62%,100%{opacity:0}}
@keyframes p1650-k3{0%,60%{opacity:0}64%,100%{opacity:1}}
@keyframes p1650-pa{0%{transform:translate(0,0)}30%{transform:translate(40px,-50px)}50%,88%{transform:translate(80px,-90px)}100%{transform:translate(0,0)}}
@keyframes p1650-pb{0%{transform:translate(0,0)}30%{transform:translate(-40px,-50px)}50%,88%{transform:translate(-120px,-90px)}100%{transform:translate(0,0)}}
@keyframes p1650-glow{0%,48%{r:6}55%,88%{r:11}100%{r:6}}
@media (prefers-reduced-motion: reduce){.p1650-wrap *{animation:none!important}.p1650-cap>span:nth-child(n+2){opacity:0}.p1650-cap>span:first-child{opacity:1}.p1650-pb{transform:translate(-120px,-90px)}.p1650-pa{transform:translate(80px,-90px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1650-wrap">
        <svg viewBox="0 0 320 140" width="100%" style={{ maxWidth: 360 }} role="img" aria-label="Two walkers climb parent links and meet at the lowest common ancestor">
          <line className="p1650-edge" x1="160" y1="20" x2="80" y2="60" />
          <line className="p1650-edge" x1="160" y1="20" x2="240" y2="60" />
          <line className="p1650-edge" x1="80" y1="60" x2="40" y2="110" />
          <line className="p1650-edge" x1="240" y1="60" x2="280" y2="110" />
          <circle className="p1650-lca" cx="160" cy="20" r="6" fill="var(--primary)" />
          <g fill="var(--surface2)" stroke="var(--border)">
            <circle cx="80" cy="60" r="10" />
            <circle cx="240" cy="60" r="10" />
            <circle cx="40" cy="110" r="10" />
            <circle cx="280" cy="110" r="10" />
          </g>
          <text x="40" y="114" textAnchor="middle" fontSize="10" fill="var(--text)">p</text>
          <text x="280" y="114" textAnchor="middle" fontSize="10" fill="var(--text)">q</text>
          <circle className="p1650-pa" cx="40" cy="110" r="6" fill="var(--text)" />
          <circle className="p1650-pb" cx="280" cy="110" r="6" fill="var(--primary)" />
          <text x="160" y="50" textAnchor="middle" fontSize="10" fill="var(--text-dim)">shared ancestor</text>
        </svg>
        <div className="p1650-cap">
          <span>Both walkers start at their own node and climb one parent at a time</span>
          <span>Each walker that reaches the root jumps to the other start and keeps climbing</span>
          <span>Both now stand on the same node: that node is the lowest common ancestor</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: find the first node both paths share, without storing sets.</div>
      </div>
    </>
  )
}
