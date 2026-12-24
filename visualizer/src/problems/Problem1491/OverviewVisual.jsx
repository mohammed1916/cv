// Overview visual for 1491: drop one min and one max salary, then average the rest.
const CSS = `.p1491-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1491-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1491-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1491-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1491-a{opacity:1;animation:p1491-ka 9s infinite}
.p1491-b,.p1491-c{opacity:0;animation-duration:9s;animation-iteration-count:infinite}
.p1491-b{animation-name:p1491-kb}.p1491-c{animation-name:p1491-kc}
.p1491-ext{animation:p1491-dim 9s infinite}
.p1491-avg{animation:p1491-kc 9s infinite;opacity:0}
@keyframes p1491-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1491-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1491-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@keyframes p1491-dim{0%,30%{opacity:1}34%,100%{opacity:.2}}
@media (prefers-reduced-motion: reduce){.p1491-wrap *{animation:none!important}.p1491-b,.p1491-c,.p1491-avg{opacity:0!important}.p1491-cap span.p1491-a{opacity:1!important}}`

const values = [5, 2, 9, 4, 7]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1491-wrap">
        <svg viewBox="0 0 320 150" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Five salary bars; the smallest and largest are removed before averaging">
          <line x1="20" y1="120" x2="300" y2="120" stroke="var(--border)" />
          {values.map((v, i) => {
            const x = 30 + i * 56
            const h = v * 10
            const isMin = v === 2
            const isMax = v === 9
            const cls = isMin || isMax ? 'p1491-ext' : undefined
            return (
              <g key={i}>
                <rect className={cls} x={x} y={120 - h} width={36} height={h} rx={4}
                  fill={isMin || isMax ? '#fca5a5' : 'var(--primary)'} opacity={isMin || isMax ? undefined : 0.85} />
                <text x={x + 18} y={135} textAnchor="middle" fill="var(--text-dim)" fontSize="11">{v}</text>
                {isMin && <text className="p1491-a" x={x + 18} y={120 - h - 6} textAnchor="middle" fill="var(--text)" fontSize="11">min</text>}
                {isMax && <text className="p1491-a" x={x + 18} y={120 - h - 6} textAnchor="middle" fill="var(--text)" fontSize="11">max</text>}
              </g>
            )
          })}
          <line className="p1491-avg" x1="20" x2="300" y1={120 - 53} y2={120 - 53} stroke="var(--primary)" strokeDasharray="4 3" />
          <text className="p1491-avg" x="300" y={120 - 57} textAnchor="end" fill="var(--primary)" fontSize="11">avg 5.33</text>
        </svg>
        <div className="p1491-cap">
          <span className="p1491-a">Mark the single smallest (2) and largest (9) salary</span>
          <span className="p1491-b">Drop both; only the middle values 5, 4 and 7 remain</span>
          <span className="p1491-c">Average the kept values: (5 + 4 + 7) / 3 = 5.33</span>
        </div>
        <div className="p1491-goal">Goal: average everything except one minimum and one maximum.</div>
      </div>
    </>
  )
}
