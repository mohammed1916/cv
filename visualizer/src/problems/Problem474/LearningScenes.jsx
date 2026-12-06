// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Scene ids for the guided story. Wire these into storyGuide.guidedTutorial when it is added.
export const LEARNING_SCENES = [
  { id: 'req-budget', title: 'Two budgets' },
  { id: 'req-cost', title: 'What a string costs' },
  { id: 'req-once', title: 'Each string once' },
  { id: 'edge-no-fit', title: 'A string that never fits' },
  { id: 'edge-zero-budget', title: 'A budget of zero' },
  { id: 'impl-start', title: 'Empty table' },
  { id: 'impl-count', title: 'Count the string' },
  { id: 'impl-skip', title: 'Skip a string that does not fit' },
  { id: 'impl-cell', title: 'Update one cell' },
  { id: 'impl-done', title: 'Read dp[m][n]' },
  { id: 'intuition-backward', title: 'Why the budget runs downward' },
  { id: 'chosen-strategy', title: 'Chosen approach' },
]

// Own inputs for the edge scenes. Each is checked against a subset search in the tests.
export const edgeExamples = [
  { sceneId: 'edge-no-fit', label: 'A string needs three zeros, but only two are allowed', input: '{"strs":["000","1"],"m":2,"n":2}' },
  { sceneId: 'edge-zero-budget', label: 'No zeros allowed, so only the all-ones string can be taken', input: '{"strs":["11","1","0"],"m":0,"n":1}' },
]

export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'setup',
  'impl-count': frame => frame.phase === 'item',
  'impl-skip': frame => frame.phase === 'skip',
  'impl-cell': frame => frame.phase === 'cell',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Create a table with one row for each zero budget and one column for each one budget. Every entry starts at 0, because no string has been chosen yet.',
  'impl-count': 'Take the next string and count its zeros and ones. Those counts are what choosing it spends from the budget.',
  'impl-skip': 'The string needs more zeros or more ones than the budget has, so it cannot be chosen at all. The loops are skipped and the table keeps its values.',
  'impl-cell': 'For this cell, compare keeping the old count with taking the string. Taking it means reading the best count for the leftover budget and adding one.',
  'impl-done': 'Every string has been considered, so the full budget cell holds the most strings that fit.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'req-budget': 'There are two limits: at most m zeros and at most n ones may be used in total. Choosing a set of strings is allowed only when their zeros add up to no more than m and their ones add up to no more than n. The goal is to choose as many strings as possible.',
  'req-cost': 'Each string has a cost in zeros and a cost in ones. A string such as "0110" costs two zeros and two ones. The cost is fixed, so the only question is which strings to pick so the budget holds.',
  'req-once': 'Each string can be used at most once. Choosing a string uses up its costs, and the same string cannot be counted a second time. This is why the table is filled in a particular order.',
  'edge-no-fit': 'A string that needs more zeros or ones than the whole budget can never be chosen. The code must not write to the table for it, and it does not change the answer. Here the string needs three zeros while only two are allowed.',
  'edge-zero-budget': 'When m is 0, no zeros may be used, so any string containing a zero is out. Only strings made of ones can be taken, and they are limited by n. The table has a single row and the same rules still apply.',
  'intuition-backward': 'The table is filled from the largest budget down to the smallest. A cell then reads cells that still describe the state before this string was considered. Going upward would let the same string be taken twice in one pass.',
  'chosen-strategy': 'The approach is a two-dimensional knapsack. The table holds the best count for every pair of budgets, and each string updates it once. The work is the number of strings times the table size.',
}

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

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

const CELL = {
  base: { minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  dependency: { background: 'var(--surface-alt, #e0f2fe)', color: 'var(--text)', fontWeight: 700 },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  changed: { background: '#dcfce7', color: '#0f172a', fontWeight: 700 },
}

// The budget table. The current cell is filled, and the cell it reads from is outlined.
function BudgetTable({ dp, m, n, frame }) {
  const isCell = frame?.phase === 'cell'
  const from = isCell ? { i: frame.i - frame.zeros, j: frame.j - frame.ones } : null
  return <div aria-label="Budget table" style={{ overflowX: 'auto', margin: '8px 0' }}>
    <table style={{ borderCollapse: 'separate', borderSpacing: 3, fontFamily: 'monospace', fontSize: 12 }}>
      <thead>
        <tr>
          <th style={{ color: 'var(--text-muted)', fontWeight: 400 }}>zeros \ ones</th>
          {Array.from({ length: n + 1 }, (_, j) => <th key={j} style={{ fontWeight: 400, color: 'var(--text-muted)' }}>{j}</th>)}
        </tr>
      </thead>
      <tbody>
        {dp.map((row, i) => <tr key={i}>
          <th style={{ fontWeight: 400, color: 'var(--text-muted)' }}>{i}</th>
          {row.map((value, j) => {
            const now = isCell && frame.i === i && frame.j === j
            const dep = from && from.i === i && from.j === j
            const style = now ? (frame.changed ? CELL.changed : CELL.current) : dep ? CELL.dependency : CELL.plain
            return <td key={j} style={{ ...CELL.base, ...style }} aria-current={now ? 'step' : undefined}>{value}</td>
          })}
        </tr>)}
      </tbody>
    </table>
    {isCell && <p style={{ margin: '4px 0 0', fontSize: 12 }}>
      Filled cell: ({frame.i}, {frame.j}). Outlined cell it reads: ({from.i}, {from.j}). {frame.changed ? 'Updated.' : 'Kept.'}
    </p>}
  </div>
}

// The strings in input order. The string being counted is highlighted and earlier ones are dimmed.
function StringStrip({ strs, current }) {
  return <div aria-label="Strings" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {strs.map((text, index) => {
      const hot = index === current
      const done = current !== null && index < current
      return <span key={index} style={{
        fontFamily: 'monospace', padding: '4px 8px', borderRadius: 4,
        border: hot ? '2px solid #eab308' : '1px solid var(--border)',
        background: hot ? '#fef08a' : done ? '#dcfce7' : 'var(--surface)',
        color: hot || done ? '#0f172a' : 'var(--text)',
        opacity: done ? 0.7 : 1,
      }}>{text}</span>
    })}
  </div>
}

// Draws the table for one step of a run. beat selects the step, and defaults to the first one.
export default function LearningScenes({ scene, run, beat = 0 }) {
  const steps = getLearningSteps({ scene, run })
  if (scene.id in IMPLEMENTATION_FILTERS) {
    const sample = steps.length ? null : sampleFor(scene.id)
    const frame = steps[beat]?.frame ?? sample?.frame ?? null
    const source = sample ?? { input: run?.input, frames: run?.frames }
    const m = source.input.m
    const n = source.input.n
    const dp = frame?.dp ?? Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
    return <section aria-label={scene.title}>
      <p>{steps[beat]?.narration ?? IMPLEMENTATION_TEXT[scene.id]}</p>
      <StringStrip strs={source.input.strs} current={frame?.item ?? null} />
      <BudgetTable dp={dp} m={m} n={n} frame={frame} />
      {!steps.length && <p><small>Shown for an authored sample, because this run does not reach this step.</small></p>}
    </section>
  }
  if (scene.id.startsWith('edge-')) {
    const example = edgeExamples.find(item => item.sceneId === scene.id)
    if (!example) return <p>{SCENE_TEXT[scene.id] ?? ''}</p>
    const sample = traceFor(example.input)
    const last = sample.frames.at(-1)
    return <section aria-label="Edge example">
      <p>{SCENE_TEXT[scene.id]}</p>
      <p><strong>{example.label}</strong></p>
      <StringStrip strs={sample.input.strs} current={null} />
      <BudgetTable dp={last.dp} m={sample.input.m} n={sample.input.n} frame={null} />
      <p>Result for this example: <output>{sample.result}</output></p>
    </section>
  }
  return <p>{SCENE_TEXT[scene.id] ?? ''}</p>
}

// Authored sample run used when the current input never reaches a step, such as a skipped string.
function sampleFor(sceneId) {
  const sample = edgeExamples.find(item => item.sceneId === 'edge-no-fit')
  const trace = traceFor(sample.input)
  const frame = trace.frames.find(item => IMPLEMENTATION_FILTERS[sceneId]?.(item))
  return { input: trace.input, frames: trace.frames, frame }
}
