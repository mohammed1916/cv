// Unique scene for Problem 292: the stone pile in groups of four, with the remainder that decides
// the first move. Large piles are shown as counts so the scene stays readable.
const DRAW_LIMIT = 40

export default function NimGameScene({ run, step }) {
  const n = run.input
  const drawn = Math.min(n, DRAW_LIMIT)
  const stones = Array.from({ length: drawn }, (_, index) => index)
  const remainderStart = n - (step.remainder ?? (n % 4))
  return <div className="nim-scene">
    <section aria-label="Stone pile">
      <h4>Pile of {n} stone(s){n > DRAW_LIMIT ? ` (first ${DRAW_LIMIT} drawn)` : ''}</h4>
      <div className="nim-pile">
        {stones.map(index => {
          const group = Math.floor(index / 4)
          const inRemainder = step.remainder !== null && index >= remainderStart && n <= DRAW_LIMIT
          const taken = step.take !== null && n <= DRAW_LIMIT && inRemainder && index < remainderStart + step.take
          const cls = ['nim-stone', group % 2 === 0 ? 'nim-stone--even' : 'nim-stone--odd', taken ? 'nim-stone--take' : '', inRemainder && !taken ? 'nim-stone--rest' : '']
          return <span key={index} className={cls.filter(Boolean).join(' ')} title={`stone ${index + 1}`} />
        })}
      </div>
      <p className="nim-sum">
        {step.remainder === null
          ? `${Math.floor(n / 4)} group(s) of four, remainder not yet counted.`
          : `${Math.floor(n / 4)} full group(s) of four, remainder ${step.remainder}.`}
      </p>
    </section>
    {step.take !== null && <p className="nim-take">Take <b>{step.take}</b> stone(s); the opponent faces {n - step.take}, a multiple of four.</p>}
    {step.result !== null && <strong className={step.result ? 'nim-yes' : 'nim-no'}>first player wins: {String(step.result)}</strong>}
    <style>{`
      .nim-scene{display:flex;flex-direction:column;gap:12px}
      .nim-scene h4{margin:0 0 6px;font-size:12px}
      .nim-pile{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px;padding:8px;border-radius:6px;background:var(--surface)}
      .nim-stone{display:block;height:22px;border-radius:5px;border:1px solid var(--border)}
      .nim-stone--even{background:#e0e7ff;color:#0f172a;}
      .nim-stone--odd{background:#c7d2fe;color:#0f172a;}
      .nim-stone--rest{outline:2px solid #f59e0b}
      .nim-stone--take{background:#f97316;border-color:#c2410c}
      .nim-sum,.nim-take{margin:0;font-size:12px}
      .nim-yes{color:#15803d}
      .nim-no{color:#b91c1c}
    `}</style>
  </div>
}
