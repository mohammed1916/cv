// Overview visual: Visits with no transactions. Own wording; loops and stops under reduced motion.
const P = 'p1581'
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
  'Visit v1 has a matching transaction row, so it is not silent.',
  'Visit v2 has no transaction row at all. It is a silent visit.',
  'Visit v3 has a transaction, so it is not silent either.',
  'Count the silent visits per customer. Customer c8 has one, so it is reported.',
]

const Row = ({ y, s, visit, customer, tx }) => (
  <g className={`${P}-g ${P}-s${s}`}>
    <rect x="10" y={y} width="280" height="30" rx="6" />
    <text className={`${P}-t`} x="50" y={y + 20}>{visit}</text>
    <text className={`${P}-t`} x="140" y={y + 20}>{customer}</text>
    <text className={`${P}-t`} x="230" y={y + 20}>{tx}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-w`}>
        <svg viewBox="0 0 300 170" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Visit rows matched against transaction rows, with the silent one selected">
          <text className={`${P}-t`} x="50" y="14">visit</text>
          <text className={`${P}-t`} x="140" y="14">customer</text>
          <text className={`${P}-t`} x="230" y="14">transaction</text>
          <Row y={22} s={0} visit="v1" customer="c7" tx="yes" />
          <Row y={62} s={1} visit="v2" customer="c8" tx="none" />
          <Row y={102} s={2} visit="v3" customer="c9" tx="yes" />
          <g className={`${P}-g ${P}-s3`}>
            <rect x="60" y="138" width="180" height="22" rx="6" />
            <text className={`${P}-t`} x="150" y="153">result: customer c8</text>
          </g>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: one row for each customer with at least one visit that has no matching transaction.</div>
      </div>
    </>
  )
}
