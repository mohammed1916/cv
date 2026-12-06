// Scenes for the guided story. Pictures and narration come from the same trace the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Requirement scenes: small fixed inputs where the wildcard rule behaves in a way worth explaining.
const EDGE_CASES = {
  'req-same-word': { input: { words: ['map'], queries: ['map'] }, lesson: 'A query that is already stored does not count: every wildcard key only holds the query itself, and zero letters changed.' },
  'req-length-differs': { input: { words: ['tree'], queries: ['trees'] }, lesson: 'Words of different lengths never share a wildcard key, so an extra letter can never be a match.' },
  'req-sibling-word': { input: { words: ['cat', 'cot'], queries: ['cat'] }, lesson: 'Even when the query is stored, a different stored word under the same key still proves one letter can change.' },
}

// Which trace phases each scene id shows. Unknown ids fall back to a plain sentence.
const PHASES_OF_SCENE = {
  start: ['build'],
  build: ['build'],
  inspect: ['probe'],
  probe: ['probe'],
  update: ['answer'],
  answer: ['answer'],
  done: ['done'],
}

const PHASE_NOTE = {
  build: 'Every stored word is filed under each pattern that hides one of its letters, so later lookups are direct.',
  probe: 'The query hides one letter at a time and looks up that pattern; a stored word there that differs from the query means exactly one letter changed.',
  answer: 'This query is settled, so its boolean joins the results in query order.',
  done: 'All queries are answered.',
}

const fmt = list => `[${list.map(String).join(', ')}]`

function edgeNarration(edge, run) {
  return `${edge.lesson} The answers are ${fmt(run.result)}.`
}

// Beats for one scene. Each beat carries the real trace frame it narrates, so the picture matches the code step.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const edge = EDGE_CASES[scene.id]
  if (edge) {
    const edgeRun = buildTrace(edge.input)
    return edgeRun.frames
      .filter(frame => frame.phase === 'probe' || frame.phase === 'done')
      .map(frame => ({ title: scene.title, narration: frame.phase === 'done' ? edgeNarration(edge, edgeRun) : frame.why, run: edgeRun, frame }))
  }
  const phases = PHASES_OF_SCENE[scene.id]
  if (phases) {
    if (!run) return []
    const frames = run.frames.filter(frame => phases.includes(frame.phase))
    if (!frames.length) return [{ title: scene.title, narration: 'This input never reaches this step, so there is nothing to show.' }]
    return frames.map(frame => ({ title: scene.title, narration: `${frame.message} ${PHASE_NOTE[frame.phase]}`, frame }))
  }
  return [{ title: scene.title, narration: `${scene.title}.` }]
}

function bucketCount(words) {
  const keys = new Set()
  for (const w of words) for (let i = 0; i < w.length; i++) keys.add(w.slice(0, i) + '*' + w.slice(i + 1))
  return keys.size
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const edge = EDGE_CASES[scene?.id]
  const run = beat?.run ?? sceneRun
  if (!run) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const { words, queries } = run.input
  return <>
    {edge && <p>Input: <code>{JSON.stringify(edge.input)}</code></p>}
    <p>Dictionary: <code>{fmt(words)}</code> filed under <strong>{bucketCount(words)}</strong> wildcard pattern(s).</p>
    {frame.query && <p>Query: <strong>{frame.query}</strong> ({queries.indexOf(frame.query) + 1} of {queries.length})</p>}
    {frame.phase === 'probe' && <>
      <p>Pattern looked up: <code>{frame.pattern}</code></p>
      <p>Stored under it: {frame.bucket.length ? frame.bucket.map(w => (
        <code key={w} style={{ marginRight: 6, fontWeight: w !== frame.query ? 700 : 400, textDecoration: w === frame.query ? 'line-through' : 'none' }}>{w}</code>
      )) : <em>nothing</em>}</p>
      {frame.compare && <p>
        {frame.compare.left.label} <code>{frame.compare.left.value}</code> {frame.compare.op} {frame.compare.right.label.toLowerCase()} <code>{frame.compare.right.value}</code>: {frame.compare.verdict}
      </p>}
    </>}
    {frame.phase === 'answer' && <p role="status">Answer for <strong>{frame.query}</strong>: <code>{String(frame.matched)}</code></p>}
    <p>Results so far: <code>{fmt(frame.results)}</code></p>
  </>
}
