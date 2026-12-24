// Overview visual: keep emails whose prefix starts with a letter and uses only letters, digits, _ . - before @leetcode.com.
const CSS = `.p1517-g{opacity:0;animation:p1517-win 12s infinite}
.p1517-a{animation-delay:0s}.p1517-b{animation-delay:3s}.p1517-c{animation-delay:6s}.p1517-d{animation-delay:9s}
@keyframes p1517-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1517-row{fill:var(--surface2);stroke:var(--border)}
.p1517-em{fill:var(--text);font:13px monospace}
.p1517-ok{fill:var(--primary);font:700 14px system-ui}
.p1517-no{fill:var(--text-dim);font:700 14px system-ui}
.p1517-cap{fill:var(--text);font:600 12px system-ui}
.p1517-goal{fill:var(--primary);font:600 12px system-ui}
@media (prefers-reduced-motion: reduce){.p1517-g{animation:none!important;opacity:0}.p1517-final{opacity:1!important}}`

const ROWS = ['ann_1@leetcode.com', '1ann@leetcode.com', 'bob.k-2@leetcode.com', 'carl@gmail.com']

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 300 220" width="100%" role="img" aria-label="Checking each e-mail against the letter-first rule">
        {ROWS.map((r, i) => (
          <g key={r}>
            <rect className="p1517-row" x={20} y={40 + i * 30} width={260} height={24} rx={5} />
            <text className="p1517-em" x={30} y={56 + i * 30}>{r}</text>
          </g>
        ))}
        <g className="p1517-g p1517-a">
          <text className="p1517-cap" x={150} y={22} textAnchor="middle">Row 1: starts with a letter, then letters, digits, _ . - and @leetcode.com</text>
          <text className="p1517-ok" x={262} y={56}>yes</text>
        </g>
        <g className="p1517-g p1517-b">
          <text className="p1517-cap" x={150} y={22} textAnchor="middle">Row 2: starts with the digit 1, so the prefix fails</text>
          <text className="p1517-no" x={262} y={86}>no</text>
        </g>
        <g className="p1517-g p1517-c">
          <text className="p1517-cap" x={150} y={22} textAnchor="middle">Row 3: letters, a dot and a hyphen are allowed in the prefix</text>
          <text className="p1517-ok" x={262} y={116}>yes</text>
        </g>
        <g className="p1517-g p1517-d p1517-final">
          <text className="p1517-cap" x={150} y={22} textAnchor="middle">Row 4: the domain must be exactly @leetcode.com</text>
          <text className="p1517-no" x={262} y={146}>no</text>
        </g>
        <text className="p1517-goal" x={150} y={205} textAnchor="middle">Goal: keep only users whose e-mail matches the pattern</text>
      </svg>
    </>
  )
}
