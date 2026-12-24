// Overview visual for 1495: filter rows by two conditions, then list distinct titles.
const CSS = `.p1495-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1495-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1495-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1495-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1495-a{opacity:1;animation:p1495-ka 9s infinite}
.p1495-b{opacity:0;animation:p1495-kb 9s infinite}
.p1495-c{opacity:0;animation:p1495-kc 9s infinite}
.p1495-drop{animation:p1495-drop 9s infinite}
@keyframes p1495-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1495-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1495-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@keyframes p1495-drop{0%,34%{opacity:1}38%,100%{opacity:.18}}
@media (prefers-reduced-motion: reduce){.p1495-wrap *{animation:none!important}.p1495-b,.p1495-c{opacity:0!important}}`

const rows = [
  { t: 'Blue Harbor', kid: 'Y', june: true },
  { t: 'Night Owls', kid: 'N', june: true },
  { t: 'Pine Track', kid: 'Y', june: false },
  { t: 'Blue Harbor', kid: 'Y', june: true },
  { t: 'Cloud Kids', kid: 'Y', june: true },
]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1495-wrap">
        <svg viewBox="0 0 330 150" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Sample viewing rows filtered by kid-friendly flag and air month">
          <text x="10" y="16" fill="var(--text-dim)" fontSize="11">title</text>
          <text x="150" y="16" fill="var(--text-dim)" fontSize="11">kid</text>
          <text x="210" y="16" fill="var(--text-dim)" fontSize="11">June 2020</text>
          {rows.map((r, i) => {
            const y = 24 + i * 22
            const dropped = r.kid !== 'Y' || !r.june
            return (
              <g key={i} className={dropped ? 'p1495-drop' : undefined}>
                <rect x="4" y={y} width="322" height="18" rx="4" fill={dropped ? 'none' : 'var(--surface2)'} stroke="var(--border)" />
                <text x="10" y={y + 13} fill="var(--text)" fontSize="11">{r.t}</text>
                <text x="150" y={y + 13} fill="var(--text)" fontSize="11">{r.kid}</text>
                <text x="210" y={y + 13} fill="var(--text)" fontSize="11">{r.june ? 'yes' : 'no'}</text>
              </g>
            )
          })}
          <text className="p1495-c" x="10" y="144" fill="var(--primary)" fontSize="12">Result: Blue Harbor, Cloud Kids (Blue Harbor appears once)</text>
        </svg>
        <div className="p1495-cap">
          <span className="p1495-a">Keep rows whose kid flag is Y: the Night Owls row (N) drops out</span>
          <span className="p1495-b">Keep only rows that air in June 2020: Pine Track drops out</span>
          <span className="p1495-c">The two remaining distinct titles form the answer</span>
        </div>
        <div className="p1495-goal">Goal: distinct titles of kid-friendly movies that air in June 2020.</div>
      </div>
    </>
  )
}
