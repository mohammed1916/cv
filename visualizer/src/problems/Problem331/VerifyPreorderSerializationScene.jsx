// Unique scene for Problem 331: the token strip (active token, consumed tokens, and "#" nulls) and the open-slot count.
// Slot boxes show up to 16 open slots; larger counts are written as a number. It reads only the frame it is given.
const MAX_SLOT_BOXES = 16

export default function VerifyPreorderSerializationScene({ run, step }) {
  const tokens = run.input.tokens
  const active = step.tokenIndex
  const shown = Math.max(0, Math.min(step.slots, MAX_SLOT_BOXES))
  const banner = step.valid === null ? null : step.valid
  return <div className="preorder-scene">
    <section aria-label="Token sequence">
      <h4>Token sequence</h4>
      <div className="preorder-tokens">
        {tokens.map((token, index) => {
          const isActive = index === active
          const isPast = active >= 0 && index < active
          const isNull = token === '#'
          const tone = isActive ? (step.phase === 'invalid' ? ' preorder-token--bad' : ' preorder-token--active')
            : isPast ? ' preorder-token--past' : ''
          return <span key={index} className={`preorder-token${isNull ? ' preorder-token--null' : ''}${tone}`}>{token}</span>
        })}
      </div>
    </section>
    <section aria-label="Open slots">
      <h4>Open slots <strong className={step.slots < 0 ? 'preorder-neg' : ''}>slots = {step.slots}</strong></h4>
      <div className="preorder-slots">
        {step.slots < 0 ? <span className="preorder-empty">negative: no slot was available for the last token</span>
          : step.slots === 0 ? <span className="preorder-empty">no open slots</span>
            : Array.from({ length: shown }).map((_, index) => <span key={index} className="preorder-slot" />)}
        {step.slots > MAX_SLOT_BOXES && <span className="preorder-empty">+{step.slots - MAX_SLOT_BOXES} more</span>}
      </div>
    </section>
    {banner !== null && <div className={`preorder-banner ${banner ? 'preorder-banner--valid' : 'preorder-banner--invalid'}`}>
      {banner ? 'VALID preorder serialization' : 'INVALID preorder serialization'}
    </div>}
    <style>{`
      .preorder-scene{display:flex;flex-direction:column;gap:12px}
      .preorder-scene h4{margin:0 0 6px;font-size:12px;display:flex;gap:10px;align-items:baseline}
      .preorder-tokens,.preorder-slots{display:flex;flex-wrap:wrap;gap:6px;min-height:34px}
      .preorder-token{padding:6px 10px;border:2px solid var(--border);border-radius:6px;font-family:monospace;font-weight:700;color:var(--text);background:var(--surface2)}
      .preorder-token--null{color:#b45309}
      .preorder-token--past{opacity:.6}
      .preorder-token--active{border-color:#38bdf8;background:rgba(56,189,248,.18)}
      .preorder-token--bad{border-color:#f87171;background:rgba(248,113,113,.18);color:#f87171}
      .preorder-slot{width:24px;height:24px;border-radius:5px;border:2px dashed #38bdf8;background:rgba(56,189,248,.12)}
      .preorder-empty{color:var(--text-muted);font-size:12px;font-family:monospace}
      .preorder-neg{color:#f87171}
      .preorder-banner{padding:12px 16px;border-radius:8px;font-weight:800;border:2px solid}
      .preorder-banner--valid{color:#22c55e;border-color:#22c55e;background:rgba(34,197,94,.12)}
      .preorder-banner--invalid{color:#f87171;border-color:#f87171;background:rgba(248,113,113,.12)}
    `}</style>
  </div>
}
