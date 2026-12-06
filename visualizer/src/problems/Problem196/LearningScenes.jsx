// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Authored sample inputs for scenes that the current run may not reach. They are not the statement examples.
const SAMPLE_INPUT = '[{"id":4,"email":"lena@mail.test"},{"id":2,"email":"omar@mail.test"},{"id":9,"email":"lena@mail.test"},{"id":6,"email":"ira@mail.test"}]'

export const edgeExamples = [
  { sceneId: 'edge-empty-table', label: 'Empty table', input: '[]' },
  { sceneId: 'edge-single-row', label: 'One row', input: '[{"id":5,"email":"solo@mail.test"}]' },
  { sceneId: 'edge-same-email-group', label: 'Every row shares one email', input: '[{"id":3,"email":"same@mail.test"},{"id":1,"email":"same@mail.test"},{"id":2,"email":"same@mail.test"}]' },
  { sceneId: 'edge-larger-id-first', label: 'Larger id listed first', input: '[{"id":8,"email":"x@mail.test"},{"id":3,"email":"x@mail.test"}]' },
  { sceneId: 'edge-no-duplicates', label: 'No repeated emails', input: '[{"id":1,"email":"a@mail.test"},{"id":2,"email":"b@mail.test"}]' },
]

// Implementation scenes show the trace frames that match one phase of the emulation.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-pick': frame => frame.phase === 'scan',
  'impl-compare': frame => frame.phase === 'compare',
  'impl-mark': frame => frame.phase === 'mark',
  'impl-keep': frame => frame.phase === 'keep',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with the full table. Nothing is marked yet, so every row is still a candidate.',
  'impl-pick': 'The outer loop takes one row as p1. Its fate depends only on rows that exist in the table.',
  'impl-compare': 'The inner loop compares p1 with each row p2. A twin needs the same email and a smaller id, and both must hold.',
  'impl-mark': 'The inner loop found a smaller-id twin, so p1 is marked and the inner loop stops early.',
  'impl-keep': 'No row was a smaller-id twin, so p1 is kept as the first row for its email.',
  'impl-done': 'Every row has been checked. Deleting the marked rows leaves exactly the kept ids.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a Person table where each row has an integer id and an email. The output is the list of ids that remain after duplicate emails are deleted, sorted in ascending order.',
  'expected-answer': 'For every email, exactly one row stays: the row with the smallest id among the rows that share that email. Every other row with that email is deleted. An email that appears once keeps its row.',
  'req-same-email': 'A row can be deleted only when another row has the same email and a smaller id. Both conditions are needed. A matching email with a larger id is not a reason to delete, and a smaller id with a different email is not either.',
  'req-keep-smallest': 'Grouping rows by email makes the rule easy to read. In each group the smallest id is kept and the others are deleted. This grouping is only for reading; the visual itself checks one row at a time.',
  'edge-empty-table': 'With no rows there is nothing to delete. The loops never run, no row is marked, and the answer is an empty list. The code does not assume that a first row exists.',
  'edge-single-row': 'One row has no other row to compare with, so it stays. The inner check finds no twin and the row is kept.',
  'edge-same-email-group': 'When every row shares one email, only the smallest id survives. Each larger id finds a smaller twin and is deleted, while the smallest id finds none and stays.',
  'edge-larger-id-first': 'The row with the larger id is listed first. It is still deleted, because the rule compares ids and not positions. The smaller id stays even though it comes later in the table.',
  'edge-no-duplicates': 'When every email is different, no row has a twin. Nothing is marked and every id is returned.',
  'intuition-first-of-group': 'Within one email group, the smallest id is the only row that never has a smaller twin. That is why it is the one that survives. Checking each row against the others finds this without sorting the table first.',
  'intuition-stop-early': 'Once a smaller-id twin is found, the row is known to be deleted, so the inner loop can stop. The remaining rows cannot change that decision.',
  'alt-group-min': 'A grouped query can express the same rule: group by email and keep the minimum id. This visual does not run SQL. It shows that the grouped answer matches the row-by-row answer for the current input.',
  'alt-self-join': 'A self-join pairs each row with rows that share its email and have a smaller id. A row that appears on the left of such a pair is deleted. This is the same condition as the inner loop, written as matching pairs.',
  'chosen-strategy': 'The row-by-row method follows the rule as written and stays close to the DELETE statement. This emulation takes O(n squared) comparisons, while a grouped query or self-join reaches the same kept rows in a real database with fewer passes.',
}

// Sample run for scenes that need a state the current input may not reach.
function sampleRun(sceneId) {
  const example = edgeExamples.find(item => item.sceneId === sceneId)
  const text = example ? example.input : SAMPLE_INPUT
  const run = buildTrace(parseInput(text))
  return run
}

// Finds the first frame matching test in the run. If the run never reaches it, uses an authored sample run instead.
function pickFrame(run, test) {
  const own = run.frames.find(test)
  if (own) return { run, frame: own }
  const sample = sampleRun('')
  return { run: sample, frame: sample.frames.find(test) }
}

const sameEmailTwins = rows => {
  const pairs = []
  for (const p1 of rows) {
    for (const p2 of rows) {
      if (p2.email === p1.email && p2.id < p1.id) pairs.push({ deleted: p1.id, twin: p2.id })
    }
  }
  return pairs
}

const groupsByEmail = rows => {
  const groups = new Map()
  for (const row of rows) {
    if (!groups.has(row.email)) groups.set(row.email, [])
    groups.get(row.email).push(row.id)
  }
  return [...groups.entries()].map(([email, ids]) => ({ email, ids: [...ids].sort((a, b) => a - b) }))
}

const TABLE_STYLE = { borderCollapse: 'collapse', fontSize: '0.85em', width: '100%' }
const CELL = { border: '1px solid var(--border)', padding: '4px 8px', textAlign: 'left' }

// The Person table. Kept rows are plain, marked rows are struck through, and the rows being compared are outlined.
function PersonTable({ rows, kept = [], marked = [], p1 = null, p2 = null }) {
  if (!rows.length) return <p><em>The table is empty.</em></p>
  return <table aria-label="Person table" style={TABLE_STYLE}>
    <thead><tr><th style={CELL}>id</th><th style={CELL}>email</th><th style={CELL}>state</th></tr></thead>
    <tbody>
      {rows.map(row => {
        const state = kept.includes(row.id) ? 'kept' : marked.includes(row.id) ? 'marked' : 'pending'
        const role = row.id === p1 ? 'p1 (checking)' : row.id === p2 ? 'p2 (compared)' : ''
        const outline = row.id === p1 ? 'inset 0 0 0 2px var(--primary)' : row.id === p2 ? 'inset 0 0 0 1px var(--text-muted, #888)' : 'none'
        const style = {
          ...CELL,
          boxShadow: outline,
          fontWeight: row.id === p1 ? 700 : 400,
          textDecoration: state === 'marked' ? 'line-through' : 'none',
          opacity: state === 'marked' ? 0.6 : 1,
          background: state === 'kept' ? 'var(--surface)' : 'transparent',
        }
        const label = role || (state === 'kept' ? 'kept' : state === 'marked' ? 'marked for delete' : 'not yet')
        return <tr key={row.id}>
          <td style={style}>{row.id}</td>
          <td style={style}><code>{row.email}</code></td>
          <td style={style}>{label}</td>
        </tr>
      })}
    </tbody>
  </table>
}

// Shows one comparison as two values, the operator, and the verdict from the trace.
function CompareBox({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    <code>{compare.left.label}: {compare.left.value}</code> {compare.op} <code>{compare.right.label}: {compare.right.value}</code>
    <br />{compare.verdict}
  </p>
}

function Outcome({ run }) {
  const done = run.frames.find(frame => frame.phase === 'done') ?? run.frames[run.frames.length - 1]
  return <>
    <PersonTable rows={run.input} kept={done.kept} marked={done.marked} />
    <p>Result for the current input: <output>{run.result.length ? run.result.join(', ') : 'no rows'}</output></p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = sampleRun(scene.id)
  const done = sample.frames.find(frame => frame.phase === 'done')
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <PersonTable rows={sample.input} kept={done.kept} marked={done.marked} />
    <p>Result for this example: <output>{sample.result.length ? sample.result.join(', ') : 'no rows'}</output></p>
  </section>
}

function SameEmailRule() {
  const sample = sampleRun('')
  const pairs = sameEmailTwins(sample.input)
  return <>
    <p>In this sample, the pairs that satisfy both conditions are:</p>
    <ul>{pairs.length
      ? pairs.map(pair => <li key={`${pair.deleted}-${pair.twin}`}>row {pair.deleted} is deleted because row {pair.twin} shares its email and has a smaller id</li>)
      : <li>no pair qualifies</li>}</ul>
  </>
}

function GroupView({ run }) {
  const groups = groupsByEmail(run.input)
  return <>
    <ul aria-label="Email groups">{groups.map(group => <li key={group.email}>
      <code>{group.email}</code>: ids {group.ids.join(', ')}, keep <output>{group.ids[0]}</output>
    </li>)}</ul>
  </>
}

function FirstOfGroup({ run }) {
  const groups = groupsByEmail(run.input)
  const multi = groups.find(group => group.ids.length > 1) ?? groups[0]
  if (!multi) return <p><em>There are no rows to group.</em></p>
  return <>
    <p>The group for <code>{multi.email}</code> lists ids {multi.ids.join(', ')}. Only id {multi.ids[0]} has no smaller twin.</p>
  </>
}

function StopEarly({ run }) {
  const { run: source, frame } = pickFrame(run, f => f.phase === 'mark')
  if (!frame) return <p><em>No row is marked for this input.</em></p>
  const compare = source.frames.filter(f => f.phase === 'compare' && f.matched && f.p1 === frame.p1).at(-1)?.compare
  return <>
    <CompareBox compare={compare} />
    <p>{frame.why}</p>
  </>
}

function SelfJoinPairs() {
  const sample = sampleRun('')
  const pairs = sameEmailTwins(sample.input)
  return <>
    <p>Matching pairs for the join condition p1.email = p2.email and p2.id &lt; p1.id:</p>
    <ul>{pairs.length
      ? pairs.map(pair => <li key={`${pair.deleted}-${pair.twin}`}>(p1 = {pair.deleted}, p2 = {pair.twin})</li>)
      : <li>no matching pairs</li>}</ul>
  </>
}

// One line per emulated frame, with the comparison when there is one and the table otherwise.
function ImplementationFrames({ run, filter }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    {frame.compare
      ? <CompareBox compare={frame.compare} />
      : <PersonTable rows={run.input} kept={frame.kept} marked={frame.marked} p1={frame.p1} p2={frame.p2} />}
  </li>)}</ol>
}

// Returns the steps the walkthrough shows for one scene. Implementation scenes use one step per trace frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <ImplementationFrames run={run} filter={IMPLEMENTATION_FILTERS[id]} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-same-email') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SameEmailRule />
  </>

  if (id === 'req-keep-smallest') return <>
    <p>{SCENE_TEXT[id]}</p>
    <GroupView run={run} />
  </>

  if (id === 'intuition-first-of-group') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FirstOfGroup run={run} />
  </>

  if (id === 'intuition-stop-early') return <>
    <p>{SCENE_TEXT[id]}</p>
    <StopEarly run={run} />
  </>

  if (id === 'alt-self-join') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SelfJoinPairs />
  </>

  if (id === 'alt-group-min') return <>
    <p>{SCENE_TEXT[id]}</p>
    <GroupView run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
