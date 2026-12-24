// Overview visual: good pairs in [1,2,3,1,1,3]. Each new value pairs with earlier equal values.
const CSS = `.p1512-g{opacity:0;animation:p1512-win 12s infinite}
.p1512-a{animation-delay:0s}.p1512-b{animation-delay:3s}.p1512-c{animation-delay:6s}.p1512-d{animation-delay:9s}
@keyframes p1512-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1512-box{fill:var(--surface2);stroke:var(--border)}
.p1512-val{fill:var(--text);font:600 14px monospace;text-anchor:middle}
.p1512-idx{fill:var(--text-dim);font:11px monospace;text-anchor:middle}
.p1512-cap{fill:var(--text);font:600 12px system-ui}
.p1512-tbl{fill:var(--text-dim);font:12px monospace}
.p1512-goal{fill:var(--primary);font:600 12px system-ui}
@media (prefers-reduced-motion: reduce){.p1512-g{animation:none!important;opacity:0}.p1512-final{opacity:1!important}}`

const VALUES = [1, 2, 3, 1, 1, 3]
const X = i => 10 + i * 48

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 300 190" width="100%" role="img" aria-label="Counting good pairs in 1 2 3 1 1 3">
        {VALUES.map((v, i) => (
          <g key={i}>
            <rect className="p1512-box" x={X(i)} y={20} width={40} height={34} rx={6} />
            <text className="p1512-val" x={X(i) + 20} y={43}>{v}</text>
            <text className="p1512-idx" x={X(i) + 20} y={70}>{i}</text>
          </g>
        ))}
        <g className="p1512-g p1512-a">
          <rect x={X(0)} y={16} width={40} height={42} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <text className="p1512-cap" x={150} y={100}>Start: no values seen, good pairs = 0</text>
          <text className="p1512-tbl" x={150} y={124}>seen  1:0   2:0   3:0</text>
        </g>
        <g className="p1512-g p1512-b">
          <rect x={X(3)} y={16} width={40} height={42} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <path d={`M ${X(3) + 20} 14 Q ${X(1) + 20} -10 ${X(0) + 20} 14`} fill="none" stroke="var(--primary)" strokeDasharray="3 3" />
          <text className="p1512-cap" x={150} y={100}>Index 3 is 1; one earlier 1 gives +1 pair</text>
          <text className="p1512-tbl" x={150} y={124}>seen  1:1   2:1   3:1   pairs 1</text>
        </g>
        <g className="p1512-g p1512-c">
          <rect x={X(4)} y={16} width={40} height={42} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <path d={`M ${X(4) + 20} 14 Q ${X(2) + 20} -20 ${X(0) + 20} 14`} fill="none" stroke="var(--primary)" strokeDasharray="3 3" />
          <text className="p1512-cap" x={150} y={100}>Index 4 is 1; two earlier 1s give +2 pairs</text>
          <text className="p1512-tbl" x={150} y={124}>seen  1:3   2:1   3:1   pairs 3</text>
        </g>
        <g className="p1512-g p1512-d p1512-final">
          <rect x={X(5)} y={16} width={40} height={42} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <text className="p1512-cap" x={150} y={100}>Index 5 is 3; one earlier 3 gives +1 pair</text>
          <text className="p1512-tbl" x={150} y={124}>seen  1:3   2:1   3:2   pairs 4</text>
        </g>
        <text className="p1512-goal" x={150} y={168} textAnchor="middle">Goal: count pairs i &lt; j with equal values</text>
      </svg>
    </>
  )
}
