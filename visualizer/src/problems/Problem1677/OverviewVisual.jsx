const css = `
.ov1677-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1677-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1677-st { opacity: 0; animation: ov1677-fade 12s linear infinite; }
.ov1677-st1 { animation-delay: 3s; }
.ov1677-st2 { animation-delay: 6s; }
.ov1677-st3 { animation-delay: 9s; }
@keyframes ov1677-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1677-row { fill: var(--surface2); stroke: var(--border); stroke-width: 1.1; }
.ov1677-hit { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1677-zero { fill: none; stroke: var(--text-dim); stroke-dasharray: 4 3; stroke-width: 1.4; }
.ov1677-link { stroke: var(--primary); stroke-width: 1.5; fill: none; }
.ov1677-tx { fill: var(--text); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1677-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1677-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1677-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1677-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1677-st { animation: none; opacity: 0; }
  .ov1677-st3 { opacity: 1; }
}
`

// Invented sample: products Apple, Bread, Cheese; Apple has invoices 5 and 3, Cheese has 4, Bread has none.
const products = [['Apple', 1], ['Bread', 2], ['Cheese', 3]]
const invoices = [['5', 1, 300, 0], ['3', 1, 180, 1], ['4', 3, 140, 2]]

const Left = ({ hit = [], zero = [] }) => products.map(([name, id], i) => (
  <g key={id}>
    <rect className={hit.includes(id) ? 'ov1677-hit' : zero.includes(id) ? 'ov1677-zero' : 'ov1677-row'} x={8} y={30 + i * 44} width={96} height={34} rx={6} />
    <text className="ov1677-tx" x={56} y={47 + i * 44}>{name}</text>
  </g>
))
const Right = ({ show = [] }) => invoices.map(([paid, pid, , k], i) => (
  show.includes(i) && (
    <g key={k}>
      <rect className="ov1677-row" x={190} y={30 + i * 44} width={120} height={34} rx={6} />
      <text className="ov1677-tx" x={250} y={47 + i * 44}>{`product ${pid}, paid ${paid}`}</text>
    </g>
  )
))

export default function OverviewVisual() {
  return (
    <div className="ov1677-root" role="img" aria-label="Left join products to invoices, summing per product so products without invoices show 0.">
      <style>{css}</style>
      <svg viewBox="0 0 330 210" aria-hidden="true">
        <g className="ov1677-st ov1677-st0">
          <Left />
          <Right show={[0, 1, 2]} />
          <text className="ov1677-cap" x={165} y={170}>Every product stays in the result, matched or not.</text>
          <text className="ov1677-cap" x={165} y={188}>Join each invoice to its product on product_id.</text>
        </g>
        <g className="ov1677-st ov1677-st1">
          <Left hit={[1]} />
          <Right show={[0, 1]} />
          <path className="ov1677-link" d="M104 47 L190 47 M104 47 L190 91" />
          <text className="ov1677-cap" x={165} y={170}>Apple matches two invoices: paid 5 + 3 = 8.</text>
          <text className="ov1677-cap" x={165} y={188}>SUM over the group gives Apple 8.</text>
        </g>
        <g className="ov1677-st ov1677-st2">
          <Left hit={[1]} zero={[2]} />
          <Right show={[2]} />
          <text className="ov1677-cap" x={165} y={170}>Bread has no invoice, so SUM would be NULL.</text>
          <text className="ov1677-cap" x={165} y={188}>COALESCE turns that NULL into 0. Bread stays listed.</text>
        </g>
        <g className="ov1677-st ov1677-st3">
          <Left hit={[1]} zero={[2]} />
          <text className="ov1677-cap" x={165} y={122}>Result, grouped by product:</text>
          <text className="ov1677-lb" x={165} y={140}>Apple paid 8 · Bread paid 0 · Cheese paid 4</text>
          <text className="ov1677-cap" x={165} y={170}>Goal: one row per product, with zeros where nothing matched.</text>
        </g>
      </svg>
      <p className="ov1677-goal"><b>Goal:</b> list every product with its invoice totals, using 0 when a product has no invoices.</p>
    </div>
  )
}
