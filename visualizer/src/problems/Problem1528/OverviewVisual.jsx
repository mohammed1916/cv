// Overview visual: s = "abc", indices = [2,0,1]. Each letter moves to the slot named by its index entry.
const CSS = `.p1528-g{opacity:0;animation:p1528-win 12s infinite}
.p1528-a{animation-delay:0s}.p1528-b{animation-delay:3s}.p1528-c{animation-delay:6s}.p1528-d{animation-delay:9s}
@keyframes p1528-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1528-cell{fill:var(--surface2);stroke:var(--border)}
.p1528-ch{fill:var(--text);font:600 15px monospace;text-anchor:middle}
.p1528-arrow{stroke:var(--primary);stroke-width:2;fill:none}
.p1528-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1528-tbl{fill:var(--text-dim);font:12px monospace;text-anchor:middle}
.p1528-goal{fill:var(--primary);font:600 12px system-ui;text-anchor:middle}
@media (prefers-reduced-motion: reduce){.p1528-g{animation:none!important;opacity:0}.p1528-final{opacity:1!important}}`

const S = 'abc'
const X = i => 30 + i * 60
const SLOT_Y = 150

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 300 210" width="100%" role="img" aria-label="Restoring abc using indices 2 0 1">
        {[...S].map((c, i) => (
          <g key={i}>
            <rect className="p1528-cell" x={X(i)} y={18} width={34} height={30} rx={5} />
            <text className="p1528-ch" x={X(i) + 17} y={39}>{c}</text>
            <text className="p1528-tbl" x={X(i) + 17} y={62}>pos {i}</text>
          </g>
        ))}
        {[0, 1, 2].map(j => (
          <g key={'s' + j}>
            <rect className="p1528-cell" x={X(j)} y={SLOT_Y} width={34} height={30} rx={5} />
            <text className="p1528-tbl" x={X(j) + 17} y={SLOT_Y + 48}>slot {j}</text>
          </g>
        ))}
        <g className="p1528-g p1528-a">
          <text className="p1528-cap" x={150} y={100}>Make 3 empty slots numbered 0, 1, 2</text>
          <text className="p1528-tbl" x={150} y={120}>nothing placed yet</text>
        </g>
        <g className="p1528-g p1528-b">
          <path className="p1528-arrow" d={`M ${X(0) + 17} 50 Q ${X(2) + 17} 110 ${X(2) + 17} ${SLOT_Y}`} />
          <text className="p1528-cap" x={150} y={100}>a (pos 0) goes to slot 2</text>
          <text className="p1528-tbl" x={150} y={120}>slot 2 = a</text>
        </g>
        <g className="p1528-g p1528-c">
          <path className="p1528-arrow" d={`M ${X(1) + 17} 50 Q ${X(0) + 17} 110 ${X(0) + 17} ${SLOT_Y}`} />
          <text className="p1528-cap" x={150} y={100}>b (pos 1) goes to slot 0</text>
          <text className="p1528-tbl" x={150} y={120}>slot 0 = b, slot 2 = a</text>
        </g>
        <g className="p1528-g p1528-d p1528-final">
          <path className="p1528-arrow" d={`M ${X(2) + 17} 50 Q ${X(1) + 17} 110 ${X(1) + 17} ${SLOT_Y}`} />
          <text className="p1528-cap" x={150} y={100}>c (pos 2) goes to slot 1; read slots left to right</text>
          <text className="p1528-tbl" x={150} y={120}>result: b c a</text>
        </g>
        <text className="p1528-goal" x={150} y={206}>Goal: rebuild the string by moving each letter to its target slot</text>
      </svg>
    </>
  )
}
