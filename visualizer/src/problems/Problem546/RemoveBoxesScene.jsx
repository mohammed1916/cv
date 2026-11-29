// Row of boxes with the dp range [i..j] outlined, the k attached boxes, and the solved memo entries.
const HUES = ['#fca5a5', '#fdba74', '#fde047', '#86efac', '#7dd3fc', '#c4b5fd', '#f9a8d4', '#a8a29e']

export default function RemoveBoxesScene({ run, step }) {
  const boxes = step.boxes ?? run.input
  const [lo, hi] = step.range ?? [null, null]
  const k = step.k ?? 0
  const colourOf = value => HUES[(value - 1) % HUES.length]
  const memo = step.memoList ?? []

  return (
    <div className="rb-scene">
      <section aria-label="Box row">
        <h4>Boxes and the current range</h4>
        <div className="rb-row">
          {k > 0 && lo !== null && (
            <span className="rb-attached" title="Boxes already glued on the left">
              {Array.from({ length: k }).map((_, index) => <i key={index} style={{ background: colourOf(boxes[lo]) }} />)}
              <em>k={k}</em>
            </span>
          )}
          {boxes.map((value, index) => {
            const inRange = lo !== null && index >= lo && index <= hi
            const isFront = lo !== null && index === lo
            return (
              <div key={index} className={`rb-box${inRange ? ' rb-box--in' : ''}${isFront ? ' rb-box--front' : ''}`}
                style={{ background: colourOf(value) }}>
                <strong>{value}</strong>
                <span className="rb-index">{index}</span>
              </div>
            )
          })}
        </div>
        <p className="rb-note">
          {lo === null ? 'No range yet.' : `dp(${lo}, ${hi}, ${k}) — outlined boxes are the sub-row being solved; the first one is the front box.`}
        </p>
      </section>

      <section aria-label="Recursion state">
        <h4>State</h4>
        <div className="rb-stats">
          <span>depth <b>{step.depth ?? 0}</b></span>
          <span>candidate <b>{step.candidate ?? '—'}</b></span>
          <span>memo entries <b>{memo.length}</b></span>
          {step.result !== null && step.result !== undefined && <span className="rb-final">result <b>{step.result}</b></span>}
        </div>
      </section>

      <section aria-label="Memo table">
        <h4>Solved (i, j, k) to points</h4>
        <div className="rb-memo">
          {memo.length === 0 ? <span className="rb-empty">nothing solved yet</span>
            : memo.slice(-12).map(entry => (
              <span key={entry.key} className={`rb-entry${step.memoHit === entry.key ? ' rb-entry--hit' : ''}`}>
                ({entry.key}) = {entry.value}
              </span>
            ))}
        </div>
        {memo.length > 12 && <p className="rb-note">Showing the 12 most recent of {memo.length}.</p>}
      </section>

      <style>{`
        .rb-scene{display:flex;flex-direction:column;gap:12px}
        .rb-scene h4{margin:0 0 6px;font-size:12px}
        .rb-row{display:flex;flex-wrap:wrap;align-items:flex-end;gap:6px;min-height:58px}
        .rb-box{position:relative;min-width:36px;padding:6px 8px 14px;border-radius:6px;border:2px solid transparent;text-align:center;color:#111827;opacity:.45;transition:opacity .15s}
        .rb-box--in{opacity:1;border-color:#0ea5e9}
        .rb-box--front{border-color:#1d4ed8;box-shadow:0 0 0 2px #bfdbfe}
        .rb-box strong{font-size:14px}
        .rb-index{position:absolute;bottom:1px;left:0;right:0;font-size:10px;color:#374151}
        .rb-attached{display:flex;align-items:center;gap:3px;padding:4px;border:1px dashed var(--border);border-radius:6px}
        .rb-attached i{display:inline-block;width:14px;height:14px;border-radius:3px;border:1px solid #374151}
        .rb-attached em{font-size:11px;font-style:normal;margin-left:4px}
        .rb-note,.rb-empty{color:var(--text-muted);font-size:12px;margin:6px 0 0}
        .rb-stats{display:flex;gap:12px;flex-wrap:wrap;font-size:12px}
        .rb-stats b{font-variant-numeric:tabular-nums}
        .rb-final{color:#15803d}
        .rb-memo{display:flex;flex-wrap:wrap;gap:6px}
        .rb-entry{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px;font-family:monospace}
        .rb-entry--hit{background:#fef08a;border-color:#eab308;color:#0f172a;}
      `}</style>
    </div>
  )
}
