// Guided-story scenes for Longest Word in Dictionary. Every pictured beat is a real frame from
// buildTrace, so the checked-words table, the parent lookups and the best word match the solver.
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace } from './algorithm.js'

// storyGuide.json lists phases only, so the scene ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What counts as a buildable word' },
  { id: 'intuition-parent', title: 'Only the parent word needs checking' },
  { id: 'build-start', title: 'Start: only the empty prefix is built' },
  { id: 'build-word', title: 'A word whose parent is built joins the set' },
  { id: 'skip-word', title: 'A word with a missing parent is blocked' },
  { id: 'best-update', title: 'A longer buildable word becomes the best' },
  { id: 'done', title: 'The longest buildable word' },
  { id: 'edge-gap', title: 'One missing link blocks every longer word' },
  { id: 'edge-tie', title: 'Equal lengths: the alphabetically smaller word wins' },
  { id: 'edge-no-start', title: 'No one-letter word means no chain at all' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We get a list of lowercase words. A word is buildable when we can grow it one letter at a time, adding letters to the end, and every intermediate step is also a word in the list. We want the longest buildable word. If two are equally long, we pick the one that comes first alphabetically. If nothing is buildable, the answer is the empty string.',
  'intuition-parent': 'Reason first: suppose the word with its last letter removed (its parent) is already known to be buildable. Then all of its shorter prefixes are words in the list too. So for any word we only need one check: is its parent buildable? If we visit shorter words first, every parent is settled before we need it. Within one length we go alphabetically, so the first longest word we find is also the alphabetically smallest.',
}

// Authored edge inputs (not from the problem statement). The solver must give each expected result.
const EDGE_CASES = {
  'edge-gap': { input: ['p', 'pe', 'pen', 'pent', 'penta', 'pens', 'q', 'qu', 'quiet'], result: 'penta', note: '"quiet" is long, but "qui" and "quie" are not in the list, so it never joins the set.' },
  'edge-tie': { input: ['t', 'to', 'tod', 's', 'so', 'sob', 'top'], result: 'sob', note: '"sob", "tod" and "top" are all length 3 and buildable. The alphabetical scan reaches "sob" first, and later equal-length words do not replace it.' },
  'edge-no-start': { input: ['ox', 'oxen', 'zap'], result: '', note: 'No word has one letter, so no word has a buildable parent and the answer is the empty string.' },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const builtList = frame => frame.rows.filter(r => r.buildable).map(r => r.word)
const quoted = word => (word ? `"${word}"` : 'none')

// Narration combines the trace's own reason (frame.why) with state recorded in the same frame.
function narrate(frame) {
  if (frame.phase === 'start') return frame.why
  if (frame.phase === 'done') return `${frame.why} Buildable words found: ${builtList(frame).map(quoted).join(', ') || 'none'}.`
  if (frame.phase === 'skip') return `${frame.why} The best word stays ${quoted(frame.best)}.`
  const verdict = frame.compare ? ` Length ${frame.compare.left.value} ${frame.compare.op} best length ${frame.compare.right.value}: ${frame.compare.verdict}` : ''
  return `${frame.why}${verdict}`
}

function beatsFor(frames, title, extra = {}) {
  return frames.map(frame => ({ title, narration: narrate(frame), frame, ...extra }))
}

// Loose matching so scene ids written elsewhere (for example from storyGuide phases) still map.
function canonicalId(id = '') {
  if (SCENE_TITLES[id] || TEXT[id] || EDGE_CASES[id]) return id
  if (/gap|missing|blocked-chain/.test(id)) return 'edge-gap'
  if (/tie|lexic|alphabet|equal/.test(id)) return 'edge-tie'
  if (/no-start|no-one|empty-answer|no-chain/.test(id)) return 'edge-no-start'
  if (/goal|problem|requirement|input-output/.test(id)) return 'problem-goal'
  if (/intuition|strategy|reason/.test(id)) return 'intuition-parent'
  if (/start|setup|init/.test(id)) return 'build-start'
  if (/skip/.test(id)) return 'skip-word'
  if (/best|update/.test(id)) return 'best-update'
  if (/build|inspect|loop|implementation/.test(id)) return 'build-word'
  if (/done|result|return|answer|finish/.test(id)) return 'done'
  return id
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = canonicalId(scene?.id)
  const title = SCENE_TITLES[id] ?? sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, result, note } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== result) throw new Error(`Edge scene ${id} expects "${result}", solver gives "${trace.result}"`)
    const beats = beatsFor(trace.frames, title, { run: trace })
    beats[beats.length - 1] = { ...beats[beats.length - 1], narration: `${beats[beats.length - 1].narration} ${note}` }
    return beats
  }
  const frames = run?.frames ?? []
  const pick = test => beatsFor(frames.filter(test), title)
  switch (id) {
    case 'build-start': return pick(f => f.phase === 'start')
    case 'build-word': return pick(f => f.phase === 'build')
    case 'skip-word': return pick(f => f.phase === 'skip')
    case 'best-update': return pick(f => f.phase === 'build' && f.compare?.op === '>')
    case 'done': return pick(f => f.phase === 'done')
    // Unknown scene id: show the whole run so the scene is never empty.
    default: return beatsFor(frames, title)
  }
}

function BuiltSet({ frame }) {
  const words = ['(empty)', ...builtList(frame)]
  return <ul aria-label="Buildable set" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0, margin: '8px 0' }}>
    {words.map(word => <li key={word} style={{
      padding: '2px 8px', borderRadius: 6, fontFamily: 'monospace', fontSize: 12, border: '1px solid currentColor',
      background: word === frame.current ? 'var(--primary-soft, rgba(8, 145, 178, 0.15))' : 'transparent',
      fontWeight: word === frame.best ? 700 : 400,
    }}>{word}</li>)}
  </ul>
}

function BeatPicture({ beat, run }) {
  const { frame } = beat
  const source = beat.run ?? run
  return <figure style={{ margin: 0 }}>
    <figcaption><strong>{frame.message}</strong></figcaption>
    {source && <IndexedSequence label="Words" length={source.input.length} valueAt={k => source.input[k]} active={source.input.indexOf(frame.current)} />}
    <RecordStateTable label="Words checked shortest first" columns={['word', 'parent', 'buildable']}
      rows={frame.rows.map(r => ({ word: r.word, parent: r.parent, buildable: r.buildable ? 'yes' : 'no' }))}
      activeRow={frame.rows.findIndex(r => r.word === frame.current)} />
    <BuiltSet frame={frame} />
    {frame.compare && <p role="note" style={{ fontFamily: 'monospace' }}>
      {frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}: {frame.compare.verdict}
    </p>}
    <p>Best so far: <output>{frame.best || 'none'}</output></p>
  </figure>
}

// Renders the beat chosen by the guided journey; falls back to listing every beat of the scene.
export default function LearningScenes({ scene, run, beat }) {
  if (beat) {
    return <section>
      <h3>{beat.title ?? sceneTitle(scene ?? {})}</h3>
      {beat.run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
      {beat.frame && <BeatPicture beat={beat} run={run} />}
      <p>{beat.narration}</p>
    </section>
  }
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  return <section>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{beats.map((item, index) => <li key={index} style={{ marginBottom: 12 }}>
      {item.frame && <BeatPicture beat={item} run={run} />}
      <p>{item.narration}</p>
    </li>)}</ol>
  </section>
}
