// Overview visual: keep patients whose code starts with DIAB1 (prefix, not a substring match).
const CSS = `.p1527-g{opacity:0;animation:p1527-win 12s infinite}
.p1527-a{animation-delay:0s}.p1527-b{animation-delay:3s}.p1527-c{animation-delay:6s}.p1527-d{animation-delay:9s}
@keyframes p1527-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1527-row{fill:var(--surface2);stroke:var(--border)}
.p1527-code{fill:var(--text);font:13px monospace}
.p1527-pre{fill:var(--primary);font:700 13px monospace}
.p1527-ok{fill:var(--primary);font:700 13px system-ui}
.p1527-no{fill:var(--text-dim);font:700 13px system-ui}
.p1527-cap{fill:var(--text);font:600 12px system-ui}
.p1527-goal{fill:var(--primary);font:600 12px system-ui}
@media (prefers-reduced-motion: reduce){.p1527-g{animation:none!important;opacity:0}.p1527-final{opacity:1!important}}`

// Invented codes. Each row: [full code, prefix-matches?]
const ROWS = [['DIAB100', true], ['ABDIAB1', false], ['DIAB2', false], ['DIAB1X', true]]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 300 200" width="100%" role="img" aria-label="Checking whether codes start with DIAB1">
        {ROWS.map(([code], i) => (
          <g key={code}>
            <rect className="p1527-row" x={20} y={40 + i * 32} width={260} height={26} rx={5} />
            <text className="p1527-code" x={32} y={58 + i * 32}>
              <tspan className="p1527-pre">{code.slice(0, 5)}</tspan>{code.slice(5)}
            </text>
          </g>
        ))}
        <g className="p1527-g p1527-a">
          <text className="p1527-cap" x={150} y={24} textAnchor="middle">DIAB100 starts with DIAB1: keep</text>
          <text className="p1527-ok" x={262} y={58}>yes</text>
        </g>
        <g className="p1527-g p1527-b">
          <text className="p1527-cap" x={150} y={24} textAnchor="middle">ABDIAB1 contains DIAB1 but does not start with it: drop</text>
          <text className="p1527-no" x={262} y={90}>no</text>
        </g>
        <g className="p1527-g p1527-c">
          <text className="p1527-cap" x={150} y={24} textAnchor="middle">DIAB2 starts with DIAB2, not DIAB1: drop</text>
          <text className="p1527-no" x={262} y={122}>no</text>
        </g>
        <g className="p1527-g p1527-d p1527-final">
          <text className="p1527-cap" x={150} y={24} textAnchor="middle">DIAB1X starts with DIAB1: keep</text>
          <text className="p1527-ok" x={262} y={154}>yes</text>
        </g>
        <text className="p1527-goal" x={150} y={190} textAnchor="middle">Goal: keep patients whose code begins with DIAB1</text>
      </svg>
    </>
  )
}
