// Unique scene for Problem 537: the two inputs split into parts, the four products (ac, bd, ad, bc)
// and the real and imaginary sums. Each tile appears only once its frame has computed it.

function Part({ label, value, active }) {
  return <div className={`cx-part${active ? ' cx-part--active' : ''}`}>
    <span>{label}</span>
    <strong>{value === null ? '–' : value}</strong>
  </div>
}

function Product({ label, value, shown }) {
  return <div className={`cx-product${shown ? ' cx-product--shown' : ''}`}>
    <span>{label}</span>
    <strong>{value === null ? '–' : value}</strong>
  </div>
}

function InputCard({ label, text }) {
  return <div className="cx-card">
    <span className="cx-title">{label}</span>
    <code>{text}</code>
  </div>
}

export default function ComplexMultiplicationScene({ run, step }) {
  const [first = '', second = ''] = run.input.split(',').map(part => part.trim())
  const parsed = step.a !== null
  return <div className="cx-scene">
    <section aria-label="Inputs">
      <h4>Inputs</h4>
      <div className="cx-inputs">
        <InputCard label="num1" text={first} />
        <InputCard label="num2" text={second} />
      </div>
    </section>
    <section aria-label="Parsed parts">
      <h4>Parsed parts</h4>
      <div className="cx-parts">
        <Part label="a (real of num1)" value={step.a} active={step.phase === 'parse' && step.activeLine === 2} />
        <Part label="b (imag of num1)" value={step.b} active={step.phase === 'parse' && step.activeLine === 2} />
        <Part label="c (real of num2)" value={step.c} active={step.phase === 'parse' && step.activeLine === 3} />
        <Part label="d (imag of num2)" value={step.d} active={step.phase === 'parse' && step.activeLine === 3} />
      </div>
    </section>
    <section aria-label="Products">
      <h4>Products {parsed ? '' : '(after parsing)'}</h4>
      <div className="cx-products">
        <Product label="ac" value={step.ac} shown={step.ac !== null} />
        <Product label="bd" value={step.bd} shown={step.bd !== null} />
        <Product label="ad" value={step.ad} shown={step.ad !== null} />
        <Product label="bc" value={step.bc} shown={step.bc !== null} />
      </div>
      <div className="cx-sums">
        <div className={`cx-sum${step.real !== null ? ' cx-sum--shown' : ''}`}>
          <span>Real = ac − bd</span>
          <strong>{step.real === null ? '–' : step.real}</strong>
        </div>
        <div className={`cx-sum${step.imag !== null ? ' cx-sum--shown' : ''}`}>
          <span>Imaginary = ad + bc</span>
          <strong>{step.imag === null ? '–' : step.imag}</strong>
        </div>
      </div>
    </section>
    {step.result !== null && <section aria-label="Result">
      <h4>Result</h4>
      <div className="cx-result">{step.result}</div>
    </section>}
    <style>{`
      .cx-scene{display:flex;flex-direction:column;gap:12px}
      .cx-scene h4{margin:0 0 6px;font-size:12px}
      .cx-inputs,.cx-parts,.cx-products,.cx-sums{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
      .cx-card,.cx-part,.cx-product,.cx-sum{padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-size:12px}
      .cx-card code{font-family:monospace;font-weight:700;color:#067db1}
      .cx-title{display:block;font-size:11px;color:var(--text-muted)}
      .cx-part span,.cx-product span,.cx-sum span{display:block;font-size:11px;color:var(--text-muted)}
      .cx-part strong,.cx-product strong,.cx-sum strong{font-family:monospace;font-size:16px}
      .cx-part--active{border:2px solid #f59e0b}
      .cx-product--shown{border:2px solid #a78bfa}
      .cx-sum--shown{border:2px solid #22c55e}
      .cx-result{padding:10px;text-align:center;font-family:monospace;font-size:22px;font-weight:700;color:#178740;border:2px solid #22c55e;border-radius:6px}
    `}</style>
  </div>
}
