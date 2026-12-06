// Scenes for the guided story. Every picture is drawn from the trace frames of the same run the walkthrough uses.
// Each frame already carries the row and column cursor, the consumed cells, the output so far and the last call.
import { parseInput, buildTrace } from './algorithm'

const SCENE_TEXT = {
  'input-output': 'The input is a list of rows, and each row is a list of numbers. The iterator returns every number in reading order: row by row, left to right. Empty rows are allowed and produce no values.',
  'start': 'Start with the cursor at row 0, column 0. Nothing has been returned yet, so the first unread value is the top-left cell.',
  'skip-row': 'When the column has moved past the end of the current row, that row has no unread values left. The cursor moves to the next row. This can happen several times in a row when rows are empty.',
  'has-next': 'hasNext() skips finished rows and then reports whether the row cursor is still inside the vector. It reads the position only, so it never moves past a value.',
  'repeat-safe': 'Calling hasNext() again at the same position gives the same answer and does not consume anything. The value at the cursor is still waiting for the next call to next().',
  'next-take': 'next() reads the value at the cursor, moves the column past it, and returns that value. The same cell is never returned twice.',
  'done': 'hasNext() has returned false because the row cursor is past the last row. Every value has been returned once, in order.',
  'edge-empty-rows': 'Empty rows in the middle and at the ends are skipped before any value is read. The iterator must not stop early at an empty row.',
  'edge-no-values': 'When every row is empty, the very first hasNext() returns false. The iterator never calls next() and returns nothing.',
}

// Authored inputs for the edge scenes. They are the author's own examples, not statement examples.
const EDGE_EXAMPLES = {
  'edge-empty-rows': '[[],[4],[],[],[9,2]]',
  'edge-no-values': '[[],[],[]]',
}

// Chooses which frames a scene shows. Each returned step has a title, narration text and the frame it draws.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  const pick = {
    'start': frame => frame.phase === 'init',
    'skip-row': frame => frame.phase === 'skip',
    'has-next': frame => frame.phase === 'check' && !String(frame.why).includes('repeats'),
    'repeat-safe': frame => frame.phase === 'check' && String(frame.why).includes('repeats'),
    'next-take': frame => frame.phase === 'take',
    'done': frame => frame.phase === 'done',
  }[scene.id]
  if (!pick) return text ? [{ title: scene.title, narration: text, frame: run.frames.at(-1) }] : []
  return run.frames.filter(pick).map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

// Draws the vector with the cursor. Grey cells were returned, the blue outline is the value next() would return,
// and the amber cell is the one returned by the latest next().
function VectorGrid({ vector, frame }) {
  const consumed = new Set((frame.consumed ?? []).map(([r, c]) => `${r},${c}`))
  const exhausted = frame.row >= vector.length
  return <div aria-label="Vector rows" style={{ display: 'flex', flexDirection: 'column', gap: 4, margin: '8px 0' }}>
    {vector.map((row, r) => {
      const current = r === frame.row && !exhausted
      return <div key={r} style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', padding: 4, borderRadius: 6, border: current ? '1px solid var(--primary)' : '1px solid transparent' }}>
        <span style={{ width: 52, fontSize: 11, color: 'var(--text-muted)' }}>row {r}</span>
        {row.length === 0
          ? <span style={{ fontSize: 11, fontStyle: 'italic', color: 'var(--text-muted)' }}>empty</span>
          : row.map((value, c) => {
            const read = consumed.has(`${r},${c}`)
            const next = current && c === frame.col
            const last = frame.lastRead && frame.lastRead[0] === r && frame.lastRead[1] === c
            return <span key={c} style={{
              minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
              border: '1px solid var(--border)', fontWeight: 600,
              background: last ? '#fde68a' : 'var(--surface)',
              color: last ? '#111827' : read ? 'var(--text-muted)' : 'var(--text)',
              opacity: read && !last ? 0.55 : 1,
              outline: next ? '2px solid var(--primary)' : 'none', outlineOffset: 1,
            }}>{value}</span>
          })}
      </div>
    })}
    {exhausted && <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Cursor is past the last row.</span>}
  </div>
}

function OutputChips({ output }) {
  if (!output.length) return <small>nothing returned yet</small>
  return <div aria-label="Returned so far" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
    {output.map((value, i) => <span key={i} style={{ padding: '3px 7px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'monospace' }}>{value}</span>)}
  </div>
}

function FrameDraw({ vector, frame }) {
  return <>
    <VectorGrid vector={vector} frame={frame} />
    <p><strong>Last call:</strong> <code>{frame.lastCall ?? 'none yet'}</code></p>
    <OutputChips output={frame.output} />
  </>
}

// A fixed sample, used when the current run does not reach a scene (for example an edge scene).
function SampleRun({ text }) {
  const sample = buildTrace(parseInput(text))
  return <section aria-label="Edge example">
    <p>Example input: <code>{text}</code></p>
    <FrameDraw vector={sample.input} frame={sample.frames.at(-1)} />
    <p>Result for this example: <output>{JSON.stringify(sample.result)}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const steps = getLearningSteps({ scene, run })
  const text = SCENE_TEXT[id] ?? scene.title

  if (EDGE_EXAMPLES[id]) return <>
    <p>{text}</p>
    <SampleRun text={EDGE_EXAMPLES[id]} />
  </>

  if (id === 'input-output' || id === 'start') return <>
    <p>{text}</p>
    {run && <FrameDraw vector={run.input} frame={run.frames[0]} />}
  </>

  if (!steps.length) return <p>{text}</p>

  return <ol style={{ paddingLeft: 18 }}>
    {steps.map((step, index) => <li key={index} style={{ marginBottom: 12 }}>
      <p>{step.narration}</p>
      <FrameDraw vector={run.input} frame={step.frame} />
    </li>)}
  </ol>
}
