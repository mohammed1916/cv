// Guided-story scenes for Paint House II. Every picture reads the same run the walkthrough uses,
// so the grid, the dp row and the next row always match the line of code being explained.
import { buildTrace, parseInput } from './algorithm.js'

// Authored edge inputs (own examples, not statement text). Each one is tied to an edge scene.
export const edgeExamples = [
  { sceneId: 'edge-single-house', label: 'One house', input: '[[4,2,7]]' },
  { sceneId: 'edge-two-colours', label: 'Two colours only', input: '[[3,8],[5,2],[4,4]]' },
  { sceneId: 'edge-tied-costs', label: 'Tied costs', input: '[[1,1,6],[1,1,6],[2,2,2]]' },
]

// Implementation scenes: one scene per phase of the algorithm, each showing the frames of that phase.
export const IMPLEMENTATION_PHASES = {
  'impl-start': 'init',
  'impl-pick': 'pick',
  'impl-combine': 'combine',
  'impl-advance': 'advance',
  'impl-done': 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Copy the first house costs into dp. The first house has no neighbour before it, so these are the best costs so far.',
  'impl-pick': 'Find the cheapest previous colour and the runner-up. The runner-up is the fallback for the colour that is cheapest.',
  'impl-combine': 'Each colour adds its own cost to the best previous value it is allowed to follow. The cheapest colour must use the runner-up, and every other colour uses the cheapest value.',
  'impl-advance': 'The new row replaces dp, so the next house is priced from these best costs.',
  'impl-done': 'After the last house, the answer is the smallest value in dp.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a list of houses, and each house lists a cost for every colour. The output is the lowest total cost for painting all houses so that no two neighbouring houses share a colour.',
  'req-neighbour-rule': 'Only neighbouring houses are restricted. If house 1 is painted colour 0, house 2 may use any colour except 0. The grid below shows the house costs that the rule applies to.',
  'edge-single-house': 'With one house there are no neighbours, so the cheapest colour is simply the smallest cost. The loop never runs, and the answer is the minimum of the first row.',
  'edge-two-colours': 'With only two colours, each house must switch colour from its neighbour. The fallback to the runner-up is what keeps the two-colour case correct.',
  'edge-tied-costs': 'When costs tie, the sort breaks ties by colour index, so the choice is deterministic. Ties do not change the minimum total.',
}

// Replays the algorithm on a run. Returns frames of one phase, or a sample run for edge scenes.
function sampleFor(input) {
  return buildTrace(parseInput(input))
}

// The house costs as a grid. The current house row is highlighted, and the cheapest and runner-up
// colours are marked, so the reader can see which costs the frame is using.
function HouseGrid({ costs, step }) {
  const colors = costs[0]?.length ?? 0
  return <table aria-label="House costs" style={{ borderCollapse: 'collapse', fontSize: 12, margin: '8px 0' }}>
    <thead><tr><th style={TH}>House</th>{Array.from({ length: colors }, (_, c) => <th key={c} style={TH}>c{c}</th>)}</tr></thead>
    <tbody>{costs.map((row, house) => <tr key={house} style={house === step?.house ? { background: 'var(--surface-muted, #dbeafe)' } : undefined}>
      <th style={TH}>{house}</th>
      {row.map((cost, c) => <td key={c} style={{ ...TD, ...(house === step?.house && step.first === c ? HOT : house === step?.house && step.second === c ? WARM : null) }}>{cost}</td>)}
    </tr>)}</tbody>
  </table>
}

const TH = { border: '1px solid var(--border)', padding: '3px 8px', textAlign: 'center' }
const TD = { border: '1px solid var(--border)', padding: '3px 8px', textAlign: 'center', fontFamily: 'monospace' }
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const WARM = { background: 'var(--surface-muted, #fde68a)', color: 'var(--text)' }

// A row of values, one per colour, with an optional caption under each.
function DpRow({ label, values, marks = {}, captions = {} }) {
  if (!values?.length) return <p><em>empty</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '6px 0' }}>
    {values.map((value, c) => <span key={c} style={{
      border: '1px solid var(--border)', borderRadius: 6, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center',
      ...(marks[c] === 'first' ? HOT : marks[c] === 'second' ? WARM : { background: 'var(--surface)', color: 'var(--text)' }),
    }}>
      <span>c{c}: {value}</span>
      {captions[c] && <small style={{ display: 'block', fontSize: '0.7em' }}>{captions[c]}</small>}
    </span>)}
  </div>
}

function marksFor(step) {
  const marks = {}
  if (step.first !== undefined && step.first !== null) marks[step.first] = 'first'
  if (step.second !== undefined && step.second !== null) marks[step.second] = 'second'
  return marks
}

// Shows one implementation phase: every frame of that phase, drawn from the same run.
function PhaseFrames({ run, phase }) {
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    {phase === 'init' || phase === 'advance' || phase === 'done'
      ? <DpRow label="dp row" values={frame.dp} />
      : <>
        <HouseGrid costs={run.input} step={frame} />
        <DpRow label="dp row" values={frame.dp} marks={marksFor(frame)} />
      </>}
    {phase === 'combine' && frame.next && <>
      <p>Next row (cheapest colour uses the runner-up, others use the cheapest):</p>
      <DpRow label="Next row" values={frame.next} marks={marksFor(frame)} captions={Object.fromEntries(frame.next.map((_, c) => [c, c === frame.first ? `+${frame.dp[frame.second] ?? frame.dp[frame.first]}` : `+${frame.dp[frame.first]}`]))} />
    </>}
    {frame.result !== null && frame.result !== undefined && <p>Minimum: <output>{frame.result}</output></p>}
  </li>)}</ol>
}

function Outcome({ run }) {
  return <>
    <HouseGrid costs={run.input} step={null} />
    <p>Lowest total cost: <output>{run.result}</output></p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = sampleFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <HouseGrid costs={sample.input} step={null} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

// Scene id -> the content to draw. Unknown ids draw nothing.
export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_PHASES[id]) return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <PhaseFrames run={run} phase={IMPLEMENTATION_PHASES[id]} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-neighbour-rule') return <>
    <p>{SCENE_TEXT[id]}</p>
    <HouseGrid costs={run.input} step={null} />
  </>

  return null
}

// Story steps for the scene. Implementation scenes get one beat per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPLEMENTATION_PHASES[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
