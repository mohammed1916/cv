// Overview visual: root fixed, left and right parts interleave freely, count minus the original order. Own values [2, 1, 3].
const P = 'p1569'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:380px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
const STEPS = [
  'Values 2, 1, 3 build a tree: 2 at the root, 1 on the left, 3 on the right.',
  'Any reordering that starts with 2 keeps the same root. The left and right parts keep their own order.',
  'Interleave the one-value left part [1] with the one-value right part [3]: 2 ways, giving 2,1,3 and 2,3,1.',
  'Both orders grow the same tree. Subtract the original order: 2 - 1 = 1 reordering.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 340 170" role="img" aria-label="Tree with root 2, children 1 and 3, and two orders 2 1 3 and 2 3 1">
          <line x1="170" y1="30" x2="100" y2="80" stroke="var(--border)" strokeWidth="2" />
          <line x1="170" y1="30" x2="240" y2="80" stroke="var(--border)" strokeWidth="2" />
          <circle cx="170" cy="30" r="16" fill="var(--primary)" />
          <text x="170" y="35" textAnchor="middle" fontSize="13" fill="var(--surface2)">2</text>
          <circle cx="100" cy="80" r="16" fill="var(--surface2)" stroke="var(--border)" />
          <text x="100" y="85" textAnchor="middle" fontSize="13" fill="var(--text)">1</text>
          <circle cx="240" cy="80" r="16" fill="var(--surface2)" stroke="var(--border)" />
          <text x="240" y="85" textAnchor="middle" fontSize="13" fill="var(--text)">3</text>
          <g className={`${P}-hl`} style={at(2)}>
            <text x="170" y="122" textAnchor="middle" fontSize="13" fill="var(--text)">order 2, 1, 3 (original)</text>
          </g>
          <g className={`${P}-hl`} style={at(2)}>
            <text x="170" y="146" textAnchor="middle" fontSize="13" fill="var(--primary)">order 2, 3, 1 (counts)</text>
          </g>
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: count orders that build the same tree, minus the original.</div>
      </div>
    </>
  )
}
