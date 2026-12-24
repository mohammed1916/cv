// Overview visual for 1501: map residents to countries, then keep countries above the overall average.
const CSS = `.p1501-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1501-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1501-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1501-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1501-a{opacity:1;animation:p1501-ka 9s infinite}
.p1501-b{opacity:0;animation:p1501-kb 9s infinite}
.p1501-c{opacity:0;animation:p1501-kc 9s infinite}
.p1501-drop{animation:p1501-drop 9s infinite}
@keyframes p1501-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1501-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1501-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@keyframes p1501-drop{0%,66%{opacity:1}70%,100%{opacity:.2}}
@media (prefers-reduced-motion: reduce){.p1501-wrap *{animation:none!important}.p1501-b,.p1501-c{opacity:0!important}}`

// Average call duration per country (invented). Overall average is 5.5.
const countries = [{ n: 'Country A', v: 8 }, { n: 'Country B', v: 3.5 }, { n: 'Country C', v: 6.5 }]

export default function OverviewVisual() {
  const base = 130
  const scale = 12
  return (
    <>
      <style>{CSS}</style>
      <div className="p1501-wrap">
        <svg viewBox="0 0 330 160" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Average call duration bars per country against the overall average">
          <line x1="20" y1={base} x2="320" y2={base} stroke="var(--border)" />
          {countries.map((c, i) => {
            const x = 50 + i * 90
            const h = c.v * scale
            const below = c.v <= 5.5
            return (
              <g key={c.n} className={below ? 'p1501-drop' : undefined}>
                <rect x={x} y={base - h} width={56} height={h} rx={5} fill="var(--primary)" />
                <text x={x + 28} y={base - h - 5} textAnchor="middle" fill="var(--text)" fontSize="11">{c.v}</text>
                <text x={x + 28} y={base + 14} textAnchor="middle" fill="var(--text-dim)" fontSize="10">{c.n}</text>
              </g>
            )
          })}
          <line x1="20" x2="320" y1={base - 5.5 * scale} y2={base - 5.5 * scale} stroke="#dc2626" strokeDasharray="5 3" />
          <text x="318" y={base - 5.5 * scale - 4} textAnchor="end" fill="#dc2626" fontSize="10">overall average 5.5</text>
          <text x="20" y="156" fill="var(--text-dim)" fontSize="10">Phone prefix decides each resident's country (sample data).</text>
        </svg>
        <div className="p1501-cap">
          <span className="p1501-a">Assign each resident to a country using the phone prefix</span>
          <span className="p1501-b">Average call duration is computed for each country</span>
          <span className="p1501-c">Keep countries whose average is above 5.5; Country B drops out</span>
        </div>
        <div className="p1501-goal">Goal: list countries whose average call duration beats the overall average.</div>
      </div>
    </>
  )
}
