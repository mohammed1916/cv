// Guided-story scenes for Minimum Index Sum of Two Lists. Each scene groups the frames of one kind of step
// from the run: indexing the first list, skipping a miss, a new best sum, a tie, a worse sum, and the report.
// Every picture is drawn from the frame data that buildTrace produces.
import { buildTrace, parseInput } from './algorithm.js'

export const SCENES = [
  { id: 'index-first-list', title: 'Index the first list' },
  { id: 'skip-miss', title: 'Skip a name missing from list 1' },
  { id: 'new-best', title: 'A smaller sum resets the answer' },
  { id: 'tie', title: 'A tied sum adds a name' },
  { id: 'worse', title: 'A larger sum changes nothing' },
  { id: 'report', title: 'Report the winners' },
]

const SCENE_BY_ID = Object.fromEntries(SCENES.map(scene => [scene.id, scene]))

// Authored input (not taken from the problem statement). Used only when a run has no frames for a scene.
// It produces a miss, a new best, a tie and a worse sum in one run.
const FALLBACK_INPUT = '{"list1":["Ramen","Taco","Pho"],"list2":["Pho","Sushi","Ramen","Taco"]}'

const SCENE_TEXT = {
  'index-first-list': 'Every name in the first list goes into a lookup table with its position. Later lookups then cost one step each, so the second list can be scanned in a single pass.',
  'skip-miss': 'A name from the second list that is absent from the first list cannot be shared, so it is skipped and the best sum stays the same.',
  'new-best': 'A shared name whose index sum is below the best so far becomes the only answer. Earlier answers are discarded because they have a larger sum.',
  'tie': 'A shared name whose index sum equals the best so far joins the answer list. Both names are now tied for the least combined index.',
  'worse': 'A shared name whose index sum is larger than the best so far cannot win, so the answer list is left as it is.',
  'report': 'The scan has finished. The answer list holds every shared name that reached the smallest index sum, in the order they appeared in the second list.',
}

// Frames that belong to one scene. If the run has none, the scene uses the authored fallback run.
function framesFor(run, sceneId) {
  const matches = frame => {
    if (sceneId === 'index-first-list') return frame.outcome === 'index'
    if (sceneId === 'skip-miss') return frame.outcome === 'miss'
    if (sceneId === 'report') return frame.outcome === 'report'
    return frame.outcome === sceneId
  }
  const own = run.frames.filter(matches)
  if (own.length) return { frames: own, usedFallback: false, source: run }
  const fallback = buildTrace(parseInput(FALLBACK_INPUT))
  return { frames: fallback.frames.filter(matches), usedFallback: true, source: fallback }
}

// Explanation of one frame, built from its fields.
function explain(frame) {
  switch (frame.outcome) {
    case 'index':
      return frame.message
    case 'miss':
      return `${frame.name} is not in list 1, so no index sum exists for it.`
    case 'new-best':
      return `${frame.name}: ${frame.i} + ${frame.j} = ${frame.sum}, which is below the previous best of ${frame.previous ?? 'none'}. The answer becomes [${frame.name}].`
    case 'tie':
      return `${frame.name}: ${frame.i} + ${frame.j} = ${frame.sum}, equal to the best of ${frame.best}. It is appended to the answer.`
    case 'worse':
      return `${frame.name}: ${frame.i} + ${frame.j} = ${frame.sum}, above the best of ${frame.best}. The answer stays [${frame.answer.join(', ')}].`
    case 'report':
      return `The smallest index sum is ${frame.best}, and the answer is [${frame.answer.join(', ')}].`
    default:
      return frame.message
  }
}

const ListStrip = ({ label, items, markIndex, markName }) => (
  <figure style={{ margin: '6px 0' }}>
    <figcaption>{label}</figcaption>
    <ol style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0, margin: 0 }}>
      {items.map((item, index) => {
        const marked = index === markIndex || item === markName
        return <li key={`${item}-${index}`} style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', background: marked ? 'var(--primary)' : 'var(--surface)', color: marked ? '#fff' : 'inherit' }}>
          <span style={{ opacity: 0.7, marginRight: 4 }}>{index}</span>{item}
        </li>
      })}
    </ol>
  </figure>
)

// One frame: the lists with the current positions marked, the sum, and the answer so far.
function FrameBeat({ frame, input }) {
  const isMatch = frame.outcome === 'new-best' || frame.outcome === 'tie' || frame.outcome === 'worse'
  return <li>
    <p><strong>{frame.message}</strong></p>
    {frame.phase === 'start' && <ListStrip label="List 1 (indexed)" items={input.list1} />}
    {frame.phase !== 'start' && frame.phase !== 'done' && <>
      <ListStrip label="List 1" items={input.list1} markIndex={isMatch ? frame.i : undefined} />
      <ListStrip label="List 2" items={input.list2} markIndex={frame.j} />
    </>}
    {isMatch && <p>Index sum: {frame.i} + {frame.j} = <output>{frame.sum}</output>. Best sum: {frame.best}.</p>}
    {frame.outcome === 'miss' && <p>Current name: {frame.name}, not found in list 1.</p>}
    <p>Answer so far: [{frame.answer.join(', ')}]</p>
    <p>{explain(frame)}</p>
  </li>
}

// Beats for the walkthrough. Each beat is one frame of the scene.
export function getLearningSteps({ scene, run }) {
  const info = SCENE_BY_ID[scene?.id]
  if (!info || !run) return []
  const { frames } = framesFor(run, info.id)
  return frames.map(frame => ({ title: info.title, narration: `${SCENE_TEXT[info.id]} ${explain(frame)}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const info = SCENE_BY_ID[scene?.id]
  if (!info) return <p>{scene?.title ?? 'Unknown step'}</p>
  if (!run) return <p>No valid input.</p>
  const { frames, usedFallback, source } = framesFor(run, info.id)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[info.id]}</p>
    {usedFallback && <p><em>This input has no such step, so the example below uses an authored input: {FALLBACK_INPUT}.</em></p>}
    <ol>{frames.map((frame, index) => <FrameBeat key={index} frame={frame} input={source.input} />)}</ol>
  </>
}
