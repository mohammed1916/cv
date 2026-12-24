// Overview visual for 1494: track finished courses as a bitmask, one semester at a time.
const CSS = `.p1494-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1494-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1494-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1494-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1494-a{opacity:1;animation:p1494-ka 9s infinite}
.p1494-b{opacity:0;animation:p1494-kb 9s infinite}
.p1494-c{opacity:0;animation:p1494-kc 9s infinite}
.p1494-ready{animation:p1494-ka 9s infinite}
@keyframes p1494-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1494-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1494-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1494-wrap *{animation:none!important}.p1494-b,.p1494-c{opacity:0!important}}`

const courses = ['C0', 'C1', 'C2', 'C3']

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1494-wrap">
        <svg viewBox="0 0 330 120" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Four courses and the finished-course bitmask over semesters">
          {courses.map((c, i) => (
            <g key={c}>
              <rect className={i < 2 ? 'p1494-ready' : undefined} x={20 + i * 76} y={10} width={60} height={28} rx={6} fill={i < 2 ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />
              <text x={50 + i * 76} y={29} textAnchor="middle" fill="var(--text)" fontSize="12">{c}</text>
            </g>
          ))}
          <text className="p1494-a" x="20" y="66" fill="var(--text)" fontSize="13" fontFamily="monospace">mask 0000  (nothing finished)</text>
          <text className="p1494-b" x="20" y="66" fill="var(--text)" fontSize="13" fontFamily="monospace">mask 0110  (C1 and C2 finished)</text>
          <text className="p1494-c" x="20" y="66" fill="var(--text)" fontSize="13" fontFamily="monospace">mask 1111  (all four finished)</text>
          <text x="20" y="100" fill="var(--text-dim)" fontSize="11">Bit i set means course i is finished. Each semester adds up to k ready courses.</text>
        </svg>
        <div className="p1494-cap">
          <span className="p1494-a">Semester 1: C0 and C1 have no prerequisites, so both are ready</span>
          <span className="p1494-b">With k = 2, take C1 and C2 next: the mask becomes 0110</span>
          <span className="p1494-c">Semester 2 finishes the rest and the mask reaches 1111</span>
        </div>
        <div className="p1494-goal">Goal: the fewest semesters until every course bit is set.</div>
      </div>
    </>
  )
}
