// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.

const IMPLEMENTATION_FILTERS = {
  'impl-check': frame => frame.phase === 'check',
  'impl-add': frame => frame.phase === 'add_stair',
  'impl-spend': frame => frame.phase === 'use_coins',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-check': 'Compare the coins left with the size of the next row. The row needs stairs + 1 coins, so it is built only when enough coins remain.',
  'impl-add': 'The row fits, so the count of complete rows goes up by one.',
  'impl-spend': 'The new row uses its coins, so they are taken out of the pile. Whatever is left carries over.',
  'impl-done': 'The next row no longer fits, so the loop stops and the count of complete rows is returned.',
}

const SCENE_TEXT = {
  'input-output': 'The input is one whole number n, the number of coins. The output is how many complete staircase rows fit, where row i holds exactly i coins. An incomplete last row does not count.',
  'expected-answer': 'Row 1 needs 1 coin, row 2 needs 2, row 3 needs 3, and so on. Keep building rows while the coins left cover the next row. The number of rows built is the answer.',
}

// Scenes that are not tied to one frame use the authored narration only.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id] ?? IMPLEMENTATION_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Staircase view: complete rows are solid, the next row is dashed and marked as built or too short.
export default function ArrangingCoinsLearningScene({ run, beat }) {
  const frame = beat?.frame ?? run.frames.at(-1)
  const rows = Array.from({ length: frame.stairs }, (_, index) => index + 1)
  const nextNeed = frame.stairs + 1
  const canBuild = frame.remaining >= nextNeed
  const showNext = frame.phase !== 'done'
  return <div className="ac-scene">
    <div className="ac-stats" aria-label="Coin counts">
      <span>Coins n: <b>{run.input}</b></span>
      <span>Used: <b>{frame.used}</b></span>
      <span>Remaining: <b>{frame.remaining}</b></span>
      <span>Complete rows: <b>{frame.stairs}</b></span>
    </div>
    <div className="ac-stair" role="img" aria-label={`${frame.stairs} complete rows`}>
      {rows.map(row => <div key={row} className="ac-row ac-row--done">
        <span className="ac-label">{row}</span>
        <span className="ac-coins">{Array.from({ length: row }, (_, c) => <i key={c} />)}</span>
      </div>)}
      {showNext && <div className={`ac-row ac-row--next${canBuild ? ' ac-row--ok' : ' ac-row--short'}`}>
        <span className="ac-label">{nextNeed}</span>
        <span className="ac-coins">{Array.from({ length: Math.min(nextNeed, 40) }, (_, c) => <i key={c} />)}</span>
        <em>{canBuild ? `${nextNeed} needed, ${frame.remaining} left: build it` : `${nextNeed} needed, only ${frame.remaining} left: stop`}</em>
      </div>}
    </div>
    <p className="ac-note">{frame.stairs === 0 && frame.phase === 'init' ? 'No rows built yet.' : `Rows built so far: ${frame.stairs}.`}</p>
    <style>{`
      .ac-scene{display:flex;flex-direction:column;gap:10px;font-size:12px}
      .ac-stats{display:flex;gap:12px;flex-wrap:wrap}
      .ac-stair{display:flex;flex-direction:column;gap:4px;align-items:flex-start}
      .ac-row{display:flex;align-items:center;gap:6px;padding:3px 6px;border-radius:4px}
      .ac-row--done{background:#dbeafe;color:#0f172a;}
      .ac-row--next{border:2px dashed #94a3b8}
      .ac-row--ok{border-color:#16a34a}
      .ac-row--short{border-color:#dc2626}
      .ac-row em{font-style:normal;color:var(--text-muted);margin-left:6px}
      .ac-label{min-width:24px;font-weight:700}
      .ac-coins{display:inline-flex;gap:3px;flex-wrap:wrap;max-width:100%}
      .ac-coins i{display:inline-block;width:10px;height:10px;border-radius:50%;background:#f59e0b}
      .ac-note{margin:0;color:var(--text-muted)}
    `}</style>
  </div>
}
