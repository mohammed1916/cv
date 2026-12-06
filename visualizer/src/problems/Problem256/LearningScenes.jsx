// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { COLOR_NAMES, buildTrace, parseInput } from './algorithm'

const COLOR_STYLE = ['#dc2626', '#2563eb', '#16a34a']

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-choose': frame => frame.phase === 'choose',
  'impl-commit': frame => frame.phase === 'commit',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with the first house. It has no neighbour, so each colour total is simply that house\'s cost.',
  'impl-choose': 'For each colour of the current house, look at the two other colours from the previous house, take the cheaper total, and add this house\'s cost for the colour.',
  'impl-commit': 'All three colour totals for this house are now known. They replace the previous row, so the next house reads them.',
  'impl-done': 'Every house has been processed. The answer is the smallest of the three totals for the last house.',
}

// Authored narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a list of houses, and each house lists the cost of painting it red, blue and green. The output is the smallest total cost of painting every house so that neighbouring houses never share a colour.',
  'expected-answer': 'The answer is the cheapest valid colouring of the whole row. A colouring is valid when each pair of neighbouring houses uses different colours. The answer is the total of the chosen costs, not the colours themselves.',
  'req-neighbours': 'Two neighbouring houses must not share a colour. So when we paint a house, its colour is only constrained by the house directly before it. The three colour totals for a house each choose one of the other two colours from the previous house.',
  'intuition-prefix-totals': 'Instead of tracking every full colouring, keep one total per colour for the houses painted so far, where the last house has that colour. The next house only needs these three totals, so the row of totals is enough.',
  'intuition-two-others': 'A house painted red may follow a blue or green house, so red uses the cheaper of the blue and green totals. The same idea applies to blue and green. This is why each colour looks at exactly two others.',
  'alt-brute-force': 'Trying every colouring of the row is correct but grows as 3 to the power of n. The rolling totals keep only one row, so the same answer takes one pass.',
  'chosen-strategy': 'The rolling three-colour DP makes one pass over the houses, with constant work per colour. Time is O(n) and space is O(1), because only the previous row of three totals is kept.',
  'edge-no-houses': 'With no houses there is nothing to paint, so the cost is 0. The code returns before the loop starts. This case checks that an empty list is not treated as an error.',
  'edge-one-house': 'With one house there is no neighbour to avoid, so the answer is the cheapest single cost. The loop does not run, and the minimum of the first row is returned.',
  'edge-equal-costs': 'When every cost is the same, every valid colouring costs the same. The totals grow by the same amount each house, which shows that the minimum is still taken from the last row.',
  'edge-sample-run': 'This authored three-house row is not from the problem statement. Each colour total reads only the cheaper allowed total from the previous house, and the smallest total in the last row is the answer.',
}

const EDGE_EXAMPLES = {
  'edge-no-houses': '[]',
  'edge-one-house': '[[7,2,9]]',
  'edge-equal-costs': '[[4,4,4],[4,4,4],[4,4,4]]',
  'edge-sample-run': '[[3,1,2],[4,2,5],[1,9,2]]',
}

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

// A row of three colour cells. Each shows the cost, the total, and which previous colour it reads.
function ColourRow({ frame, prev }) {
  return <div aria-label="Colour choices" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, margin: '8px 0' }}>
    {COLOR_NAMES.map((name, color) => {
      const active = frame.activeColor === color
      const pick = frame.pick?.[color]
      const hasPick = typeof pick === 'number' && prev
      return <div key={name} style={{
        padding: 8, borderRadius: 6, border: active ? '2px solid #f59e0b' : '1px solid var(--border)',
        background: active ? '#fef3c7' : 'var(--surface)', color: active ? '#0f172a' : 'var(--text)', fontSize: 12,
        display: 'flex', flexDirection: 'column', gap: 3,
      }}>
        <strong style={{ color: COLOR_STYLE[color] }}>{name}</strong>
        <span>cost {frame.cost ? frame.cost[color] : '-'}</span>
        {typeof frame.next?.[color] === 'number' && frame.next[color] !== null && <span>total {frame.next[color]}</span>}
        {hasPick && <span>reads {COLOR_NAMES[pick]} ({prev[pick]})</span>}
      </div>
    })}
  </div>
}

function Chips({ label, totals }) {
  if (!totals || totals.length !== 3) return <p><em>none yet</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {totals.map((total, color) => <span key={color} style={{ padding: '4px 8px', borderRadius: 4, background: 'var(--surface)', border: '1px solid var(--border)', fontFamily: 'monospace' }}>
      {COLOR_NAMES[color]} {total}
    </span>)}
  </div>
}

// The trace of the current run. Used for the input, the answer and the implementation scenes.
function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <p>Houses in this input: <output>{run.input.length}</output></p>
    <Chips label="Final totals" totals={last?.dp} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

function ChoiceFrames({ run }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS['impl-choose'])
  if (!frames.length) return <p>This step does not run for the current input, because there is only one house.</p>
  return <ol>{frames.map((frame, index) => {
    const prev = frame.prev
    const [a, b] = [0, 1, 2].filter(c => c !== frame.activeColor)
    return <li key={index}>
      <p>{frame.message}</p>
      <ColourRow frame={frame} prev={prev} />
      {frame.compare && <p>{COLOR_NAMES[a]} {prev[a]} and {COLOR_NAMES[b]} {prev[b]} are compared; {frame.compare.verdict}</p>}
    </li>
  })}</ol>
}

function EdgeExample({ scene }) {
  const input = EDGE_EXAMPLES[scene.id]
  if (!input) return null
  const sample = buildTrace(parseInput(input))
  return <section aria-label="Edge example">
    <p>Example houses: <code>{input}</code></p>
    <Chips label="Final totals for the example" totals={sample.frames[sample.frames.length - 1]?.dp} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      {frame.phase !== 'choose' && <Chips label="Totals" totals={frame.dp} />}
      {frame.phase === 'choose' && <ColourRow frame={frame} prev={frame.prev} />}
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-neighbours' || id === 'intuition-two-others') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ChoiceFrames run={run} />
  </>

  if (id === 'intuition-prefix-totals') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Chips label="Totals carried between houses" totals={run.frames.find(frame => frame.phase === 'commit')?.dp} />
  </>

  if (SCENE_TEXT[id]) return <p>{SCENE_TEXT[id]}</p>

  return null
}
