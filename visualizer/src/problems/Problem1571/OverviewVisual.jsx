// Overview visual: Warehouse volume join and sum. Own wording; loops and stops under reduced motion.
const P = 'p1571'
const ON = 'fill:color-mix(in srgb,var(--primary) 24%,var(--surface2));stroke:var(--primary)'
const OFF = 'fill:var(--surface2);stroke:var(--border)'
const KF = [0, 1, 2, 3].map(k => {
  const a = k * 25
  const b = a + 25
  return `@keyframes ${P}-on${k}{0%,${a}%{${a === 0 ? ON : OFF}}${a + 1}%,${b - 1}%{${ON}}${b}%,100%{${OFF}}}`
    + `@keyframes ${P}-cap${k}{0%,${a}%{opacity:${a === 0 ? 1 : 0}}${a + 1}%,${b - 1}%{opacity:1}${b}%,100%{opacity:0}}`
    + `.${P}-s${k}{animation:${P}-on${k} 12s infinite}.${P}-c${k}{animation:${P}-cap${k} 12s infinite}`
}).join('')
const CSS = `${KF}
.${P}-w{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.${P}-g{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.${P}-e{stroke:var(--border);stroke-width:2}
.${P}-t{fill:var(--text);font-family:monospace;font-size:13px;text-anchor:middle}
.${P}-caps{display:grid}
.${P}-cap{grid-area:1/1;opacity:0;text-align:center;min-height:18px}
.${P}-c0{opacity:1}
.${P}-goal{color:var(--text-dim);font-size:12px;text-align:center}

@media (prefers-reduced-motion: reduce){.${P}-w *{animation:none!important}}`

const CAPS = [
  'Read each stock line: Alpha holds 2 units of product p1 with a volume of 6 per unit.',
  'Join by product_id. Product p2 is 1 x 1 x 4 = 4, so this line adds 4.',
  'Beta holds 3 units of p1: 3 x 6 = 18 for that warehouse.',
  'Group by warehouse. Alpha sums to 12 + 4 = 16 and Beta to 18. Sort by name.',
]

const Row = ({ y, s, name, prod, units, calc }) => (
  <g className={`${P}-g ${P}-s${s}`}>
    <rect x="10" y={y} width="280" height="34" rx="6" />
    <text className={`${P}-t`} x="40" y={y + 22}>{name}</text>
    <text className={`${P}-t`} x="110" y={y + 22}>{prod}</text>
    <text className={`${P}-t`} x="170" y={y + 22}>{units}</text>
    <text className={`${P}-t`} x="240" y={y + 22}>{calc}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-w`}>
        <svg viewBox="0 0 300 170" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Stock lines joined to product sizes and summed per warehouse">
          <text className={`${P}-t`} x="40" y="12">warehouse</text>
          <text className={`${P}-t`} x="110" y="12">product</text>
          <text className={`${P}-t`} x="170" y="12">units</text>
          <text className={`${P}-t`} x="240" y="12">units x size</text>
          <Row y={20} s={0} name="Alpha" prod="p1" units="2" calc="2x6=12" />
          <Row y={62} s={1} name="Alpha" prod="p2" units="1" calc="1x4=4" />
          <Row y={104} s={2} name="Beta" prod="p1" units="3" calc="3x6=18" />
          <g className={`${P}-g ${P}-s3`}>
            <rect x="10" y="142" width="280" height="24" rx="6" />
            <text className={`${P}-t`} x="150" y="158">Alpha 12+4 = 16 | Beta 18</text>
          </g>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: one row per warehouse with its total volume, ordered by warehouse name.</div>
      </div>
    </>
  )
}
