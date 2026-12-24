// Overview visual for 1651: a three-month window slides across the months; a month with no rides counts as zero.
const CSS = `.p1651-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1651-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1651-cap>span{grid-area:1/1;animation:p1651-k1 12s infinite}
.p1651-cap>span:nth-child(2){animation-name:p1651-k2}
.p1651-cap>span:nth-child(3){animation-name:p1651-k3}
.p1651-win{animation:p1651-slide 12s infinite}
.p1651-bar{fill:var(--surface2);stroke:var(--border)}
.p1651-zero{fill:none;stroke:var(--text-dim);stroke-dasharray:3 3}
.p1651-val{fill:var(--text);font-size:9px;text-anchor:middle}
@keyframes p1651-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1651-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1651-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1651-slide{0%,30%{transform:translateX(0)}33%,63%{transform:translateX(44px)}66%,100%{transform:translateX(88px)}}
@media (prefers-reduced-motion: reduce){.p1651-wrap *{animation:none!important}.p1651-cap>span:nth-child(n+2){opacity:0}.p1651-cap>span:first-child{opacity:1}}`

const months = [['Jan', 30], ['Feb', 0], ['Mar', 45], ['Apr', 52], ['May', 0], ['Jun', 28]]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1651-wrap">
        <svg viewBox="0 0 300 130" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="A three-month window slides across monthly ride totals">
          {months.map(([label, v], i) => {
            const h = v ? v : 0
            const x = 14 + i * 46
            return (
              <g key={label}>
                {h ? <rect className="p1651-bar" x={x} y={100 - h} width="30" height={h} rx="3" /> : <rect className="p1651-zero" x={x} y={96} width="30" height="4" />}
                <text className="p1651-val" x={x + 15} y={h ? 96 - h : 90}>{h || 0}</text>
                <text x={x + 15} y="118" textAnchor="middle" fontSize="10" fill="var(--text-dim)">{label}</text>
              </g>
            )
          })}
          <g className="p1651-win">
            <rect x="8" y="10" width="128" height="112" rx="6" fill="var(--primary)" fillOpacity="0.12" stroke="var(--primary)" />
          </g>
        </svg>
        <div className="p1651-cap">
          <span>Window of three months: sum the accepted rides in those months and divide by 3</span>
          <span>Slide one month forward and drop the oldest month from the window</span>
          <span>A month with no rides still counts as 0 in the average, so the window never skips it</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: one rolling average per month in the year.</div>
      </div>
    </>
  )
}
