// Unique scene for Problem 60: the answer slots, the pool, and the factorial blocks that split the rank.
// It reads only the frame it is given, so seeking backward needs no history.
export default function PermutationSequenceScene({ run, step }) {
  const { n } = run.input
  const filled = step.result.length
  const choosing = step.phase === 'calc' || step.phase === 'select'
  const activeSlot = choosing ? step.position : -1
  const finished = step.phase === 'done'

  return <div className="pseq-scene">
    <section aria-label="Answer digits">
      <h4>Answer digits ({Math.min(n, filled + (step.phase === 'calc' ? 1 : 0))} of {n} chosen)</h4>
      <div className="pseq-slots">
        {Array.from({ length: n }, (_, slot) => {
          const value = slot < filled ? step.result[slot] : null
          const active = slot === activeSlot && value === null
          return <div key={slot} className={`pseq-slot${value !== null ? ' is-filled' : ''}${active ? ' is-active' : ''}`}>
            <small>Slot {slot + 1}</small>
            <strong>{value ?? (active ? '?' : '–')}</strong>
          </div>
        })}
      </div>
    </section>

    <section aria-label="Remaining digits">
      <h4>Pool ({step.pool.length} left)</h4>
      <div className="pseq-pool">
        {step.pool.length === 0 ? <span className="pseq-empty">all digits placed</span>
          : step.pool.map((digit, index) => <span key={digit} className={`pseq-digit${step.index === index && choosing ? ' is-chosen' : ''}`}>
            <small>[{index}]</small>{digit}
          </span>)}
      </div>
    </section>

    {step.buckets.length > 0 && <section aria-label="Factorial blocks">
      <h4>Blocks of {step.block} permutations (index = ⌊{step.rank} ÷ {step.block}⌋ = {step.index})</h4>
      <div className="pseq-blocks">
        {step.buckets.map(bucket => <div key={bucket.digit} className={`pseq-block is-${bucket.state}`}>
          <strong>Starts with {bucket.digit}</strong>
          <span>ranks {bucket.start} to {bucket.end}</span>
          <em>{bucket.state === 'target' ? 'Target block' : bucket.state === 'skipped' ? `Skipped (${step.block} permutations)` : 'After the target'}</em>
        </div>)}
      </div>
    </section>}

    {step.block && step.buckets.length === 0 && !finished && <p className="pseq-formula">
      Block size {step.block} = {step.exponent}! and the rank is now {step.rank}.
    </p>}

    <section aria-label="Factorial table">
      <h4>Factorials</h4>
      <div className="pseq-facts">
        {step.factorial.map((value, exponent) => <span key={exponent} className={`pseq-fact${step.exponent === exponent && choosing ? ' is-current' : ''}`}>{exponent}! = {value}</span>)}
      </div>
    </section>

    {finished && <div className="pseq-final" role="status">Answer: "{run.result}"</div>}

    <style>{`
      .pseq-scene{display:flex;flex-direction:column;gap:12px}
      .pseq-scene h4{margin:0 0 6px;font-size:12px}
      .pseq-slots,.pseq-pool,.pseq-blocks,.pseq-facts{display:flex;flex-wrap:wrap;gap:6px}
      .pseq-slot{min-width:58px;padding:6px;border:1px dashed var(--border);border-radius:6px;text-align:center;display:flex;flex-direction:column}
      .pseq-slot small{font-size:10px;color:var(--text-muted)}
      .pseq-slot strong{font-size:18px}
      .pseq-slot.is-filled{border:1px solid #22c55e;background:#f0fdf4;color:#15803d}
      .pseq-slot.is-active{border:2px solid #6366f1}
      .pseq-digit{display:inline-flex;gap:4px;align-items:baseline;padding:4px 8px;border-radius:4px;background:var(--surface3,#f3f4f6);font-weight:700}
      .pseq-digit small{font-size:10px;font-weight:400}
      .pseq-digit.is-chosen{background:#6366f1;color:#fff}
      .pseq-block{display:flex;flex-direction:column;gap:2px;padding:6px 8px;border-radius:6px;border:1px solid var(--border);font-size:12px;min-width:120px}
      .pseq-block.is-target{border:2px solid #6366f1;background:#eef2ff;color:#0f172a;}
      .pseq-block.is-skipped{opacity:.6}
      .pseq-fact{padding:3px 6px;border-radius:4px;background:var(--surface3,#f3f4f6);font-size:12px}
      .pseq-fact.is-current{background:#fde68a;font-weight:700;color:#0f172a;}
      .pseq-empty,.pseq-formula{color:var(--text-muted);font-size:12px;margin:0}
      .pseq-final{padding:8px 10px;border-radius:6px;background:#f0fdf4;color:#15803d;font-weight:700}
    `}</style>
  </div>
}
