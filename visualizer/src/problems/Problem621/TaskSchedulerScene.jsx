// Unique scene for Problem 621: frequency bars and the skeleton of the greedy formula.
// Visual limit: the skeleton preview shows at most 3 blocks and 16 cells; the formula is exact.
const PREVIEW_BLOCKS = 3
const PREVIEW_CELLS = 16

export default function TaskSchedulerScene({ step }) {
  const entries = Object.entries(step.freq).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  const maxBar = Math.max(1, ...entries.map(([, count]) => count))
  const blocks = Math.max(0, step.maxFreq - 1)
  const showBlocks = Math.min(blocks, PREVIEW_BLOCKS)
  const blockRow = `${step.maxLetters.join(' ')} ${Array.from({ length: step.n }, () => '·').join(' ')}`.trim()
  const finalRow = step.maxLetters.join(' ')
  const showSkeleton = step.slots !== null

  return <div className="ts-scene">
    <section aria-label="Task frequencies">
      <h4>Frequency map</h4>
      {entries.length === 0 ? <span className="ts-empty">no tasks counted yet</span>
        : <div className="ts-bars">
          {entries.map(([task, count]) => {
            const isMax = step.maxFreq > 0 && count === step.maxFreq && step.maxLetters.includes(task)
            return <div key={task} className={`ts-bar-item${task === step.current ? ' ts-bar-item--current' : ''}${isMax ? ' ts-bar-item--max' : ''}`}>
              <div className="ts-bar" style={{ height: `${(count / maxBar) * 110}px` }} />
              <div className="ts-letter">{task}</div>
              <div className="ts-count">{count}</div>
            </div>
          })}
        </div>}
    </section>
    <section aria-label="Formula state" className="ts-state">
      <div><span>maxFreq</span><strong>{step.maxFreq || '–'}</strong></div>
      <div><span>tie count</span><strong>{step.maxCount || '–'}</strong></div>
      <div><span>n</span><strong>{step.n}</strong></div>
      <div><span>slots</span><strong>{step.slots ?? '–'}</strong></div>
    </section>
    {showSkeleton && <section aria-label="Skeleton preview">
      <h4>Skeleton preview ({blocks} block{blocks === 1 ? '' : 's'} of {step.n + 1} slots, then the final row)</h4>
      <div className="ts-skeleton">
        {Array.from({ length: showBlocks }, (_, i) => <div key={i} className="ts-row">
          {blockRow.split(' ').slice(0, PREVIEW_CELLS).map((cell, j) => <span key={j} className={cell === '·' ? 'ts-cell ts-cell--idle' : 'ts-cell ts-cell--task'}>{cell}</span>)}
          {blockRow.split(' ').length > PREVIEW_CELLS && <span className="ts-cell ts-cell--more">…</span>}
        </div>)}
        {blocks > showBlocks && <div className="ts-more">… {blocks - showBlocks} more block{blocks - showBlocks === 1 ? '' : 's'}</div>}
        <div className="ts-row">
          {finalRow.split(' ').map((cell, j) => <span key={j} className="ts-cell ts-cell--task">{cell}</span>)}
        </div>
      </div>
    </section>}
    {step.result !== null && <div className="ts-result" role="status">Answer: <strong>{step.result}</strong></div>}
    <style>{`
      .ts-scene{display:flex;flex-direction:column;gap:10px;font-size:13px}
      .ts-scene h4{margin:0 0 6px;font-size:12px}
      .ts-bars{display:flex;gap:10px;align-items:flex-end;min-height:150px;flex-wrap:wrap}
      .ts-bar-item{display:flex;flex-direction:column;align-items:center;width:36px}
      .ts-bar{width:26px;background:#94a3b8;border-radius:4px 4px 0 0;min-height:2px}
      .ts-bar-item--max .ts-bar{background:#6366f1}
      .ts-bar-item--current .ts-letter{color:#f59e0b;font-weight:800}
      .ts-letter{font-weight:700}
      .ts-count{font-size:11px;color:var(--text-muted)}
      .ts-state{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
      .ts-state div{padding:6px;border:1px solid var(--border);border-radius:6px;text-align:center}
      .ts-state span{display:block;font-size:11px;color:var(--text-muted)}
      .ts-skeleton{display:flex;flex-direction:column;gap:6px;overflow-x:auto}
      .ts-row{display:flex;gap:4px;flex-wrap:nowrap}
      .ts-cell{min-width:24px;padding:4px 6px;border-radius:4px;text-align:center;font-weight:700}
      .ts-cell--task{background:#e0e7ff;color:#3730a3;border:1px solid #6366f1}
      .ts-cell--idle{background:#f3f4f6;color:#6b7280;border:1px dashed #9ca3af}
      .ts-cell--more,.ts-more{color:var(--text-muted)}
      .ts-result{padding:8px;border-radius:6px;background:var(--surface);font-size:14px}
      .ts-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
