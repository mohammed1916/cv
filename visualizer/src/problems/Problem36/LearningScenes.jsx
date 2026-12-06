// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows the frames for one kind of decision: the board, the cell being checked, and the digit sets of its unit.

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-empty': frame => frame.phase === 'continue',
  'impl-check': frame => frame.phase === 'check',
  'impl-record': frame => frame.phase === 'mark',
  'impl-duplicate': frame => frame.phase === 'duplicate',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Create nine empty digit sets for the rows, nine for the columns and nine for the boxes, before any cell is read.',
  'impl-empty': 'A "." cell places no digit, so it is skipped before any set is touched.',
  'impl-check': 'For a filled cell, look up its row set, column set and box set. The digit must be absent from all three.',
  'impl-record': 'The digit passed all three checks, so it is added to the row, column and box sets for later cells.',
  'impl-duplicate': 'The digit is already in one of the three sets, so the function returns false at this cell.',
  'impl-done': 'Every filled cell passed, so the function returns true.',
}

// Narration for the non-implementation scenes. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a nine by nine grid of strings. Each filled cell holds a digit from "1" to "9", and an empty cell holds ".". The output is true when no digit repeats in any row, column or 3 by 3 box.',
  'req-three-units': 'A board can break the rule in three ways: a row, a column, or a 3 by 3 box. A digit that is fine in its row may still repeat in its column, so all three units are checked for every filled cell.',
  'req-empty-ignored': 'Empty cells are ignored because they hold no digit. A partly filled board can be valid even when it cannot be completed.',
  'intuition-seen-set': 'Scanning left to right and top to bottom, each filled digit only needs to be compared with the digits already seen in its three units. A set answers that membership question directly.',
  'intuition-box-index': 'The box index for row r and column c is 3 * floor(r / 3) + floor(c / 3). Cells in the same box share this number, so one set per box is enough.',
  'edge-empty-board': 'An empty board has no digits at all, so every cell is skipped and the result is true.',
  'edge-duplicate-in-box': 'Two equal digits can share only a box, not a row or column. The box set still catches them, so all three checks are needed.',
  'alt-rescan-units': 'Another method scans every row, column and box after filling, one unit at a time. It finds the same answer, but it reads each cell three times in separate passes instead of once.',
  'chosen-strategy': 'The one-pass method keeps a set per unit and checks each filled cell once against three sets. The board size is fixed, so the time and space stay constant.',
}

// Builds the story steps. Implementation scenes list their matching frames; text scenes show one beat.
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
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const CELL = {
  base: { width: 30, height: 30, boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontWeight: 600, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' },
  unit: { background: 'color-mix(in srgb, var(--primary) 12%, var(--surface))' },
  recorded: { background: 'color-mix(in srgb, var(--primary) 25%, var(--surface))' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  conflict: { background: '#fecaca', color: '#991b1b', fontWeight: 700, outline: '2px solid #dc2626' },
}

// The 9 by 9 board for one frame. Filled cells already passed (before the current position) are tinted,
// the current cell is highlighted, and the cell that clashes with it is outlined. Text stays in every cell.
function BoardSnapshot({ board, frame }) {
  const current = frame.pos !== null && frame.pos < 81 ? frame.pos : null
  const conflictCells = frame.conflict ? [[frame.r, frame.c], frame.conflict.with] : []
  return <div role="table" aria-label="Sudoku board" style={{ display: 'inline-flex', flexDirection: 'column', border: '2px solid var(--border)', margin: '8px auto' }}>
    {board.map((row, r) => <div key={r} role="row" style={{ display: 'flex' }}>
      {row.map((cell, c) => {
        const pos = 9 * r + c
        const box = 3 * Math.floor(r / 3) + Math.floor(c / 3)
        const inUnit = current !== null && (r === frame.r || c === frame.c || box === frame.box)
        const recorded = current !== null && pos < current && cell !== '.'
        const isCurrent = current !== null && pos === current
        const isConflict = conflictCells.some(([rr, cc]) => rr === r && cc === c)
        const style = {
          ...CELL.base,
          ...(inUnit ? CELL.unit : {}),
          ...(recorded ? CELL.recorded : {}),
          ...(isConflict ? CELL.conflict : {}),
          ...(isCurrent ? CELL.current : {}),
          borderRight: c % 3 === 2 && c < 8 ? '2px solid var(--border)' : undefined,
          borderBottom: r % 3 === 2 && r < 8 ? '2px solid var(--border)' : undefined,
        }
        return <span key={c} role="cell" style={style} aria-label={`row ${r + 1}, column ${c + 1}, ${cell === '.' ? 'empty' : cell}`}>{cell}</span>
      })}
    </div>)}
  </div>
}

// The digit sets for the checked cell's row, column and box, taken from the frame's snapshot.
function UnitSets({ frame }) {
  const sets = [
    { label: `Row ${frame.r + 1}`, digits: frame.rowDigits[frame.r] },
    { label: `Column ${frame.c + 1}`, digits: frame.colDigits[frame.c] },
    { label: `Box ${frame.box + 1}`, digits: frame.boxDigits[frame.box] },
  ]
  return <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 6, margin: '8px 0', fontSize: 13 }}>
    {sets.map(set => <div key={set.label} style={{ padding: 6, border: '1px solid var(--border)', borderRadius: 6 }}>
      <dt style={{ fontWeight: 700 }}>{set.label}</dt>
      <dd style={{ margin: '2px 0 0', color: 'var(--text-muted, #4b5563)' }}>{set.digits.length ? set.digits.join(' ') : 'none yet'}</dd>
    </div>)}
  </dl>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      {frame.phase !== 'init' && frame.pos !== null && frame.pos < 81 && <>
        <BoardSnapshot board={run.input} frame={frame} />
        {frame.phase !== 'continue' && <UnitSets frame={frame} />}
      </>}
      {frame.phase === 'init' && <BoardSnapshot board={run.input} frame={{ ...frame, pos: null }} />}
      {frame.phase === 'done' && <BoardSnapshot board={run.input} frame={{ ...frame, pos: null }} />}
      {frame.phase === 'duplicate' && frame.compare && <p role="status">{frame.compare.verdict}</p>}
    </li>)}</ol>
  }

  return <div>
    <p>{SCENE_TEXT[id] ?? 'This scene has no text for the current input.'}</p>
    {id === 'input-output' && <BoardSnapshot board={run.input} frame={{ pos: null, r: null, c: null, box: null, conflict: null }} />}
  </div>
}
