// Overview visual: orders filtered above 20, grouped by month, distinct orders and customers counted. Own invented rows.
const P = 'p1565'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:400px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
// order id, customer, invoice, month
const ROWS = [
  ['o1', 'Ana', 30, 'Jan'],
  ['o2', 'Ana', 30, 'Jan'],
  ['o3', 'Ben', 12, 'Jan'],
  ['o4', 'Ben', 45, 'Feb'],
]
const STEPS = [
  'Four invented orders with a customer, an invoice value and a month.',
  'Keep only invoices strictly above 20. The order worth 12 is dropped.',
  'Group the kept orders by month. January keeps o1 and o2; February keeps o4.',
  'Count distinct orders and distinct customers per month: Jan gives 2 orders and 1 customer, Feb gives 1 and 1.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 380 170" role="img" aria-label="Orders grouped by month after keeping invoices above 20">
          {ROWS.map(([id, who, amt, mon], r) => {
            const y = 14 + r * 34
            const dropped = amt <= 20
            return (
              <g key={id} className={`${P}-hl`} style={at(dropped ? 1 : 2)}>
                <rect x="20" y={y} width="260" height="28" rx="6" fill="var(--surface2)" stroke={dropped ? 'var(--border)' : 'var(--primary)'} />
                <text x="34" y={y + 19} fontSize="12" fill="var(--text)">{id}  {who}  {amt}  {mon}</text>
              </g>
            )
          })}
          <g className={`${P}-hl`} style={at(3)}>
            <rect x="300" y="30" width="70" height="60" rx="8" fill="var(--primary)" />
            <text x="335" y="56" textAnchor="middle" fontSize="11" fill="var(--surface2)">Jan 2 / 1</text>
            <text x="335" y="76" textAnchor="middle" fontSize="11" fill="var(--surface2)">Feb 1 / 1</text>
          </g>
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: one row per month with distinct order and customer counts.</div>
      </div>
    </>
  )
}
