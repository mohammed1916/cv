// Guided-story scenes for Sentence Similarity. Every picture is a frame produced by buildTrace,
// so the highlighted position, the two words and the verdict match the solver exactly.
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace } from './algorithm.js'

// This folder has no storyGuide.json, so the scene ids are declared and exported here.
// They follow the trace phases: start, match, fail, done.
export const SCENES = [
  { id: 'problem-goal', title: 'When two sentences count as similar' },
  { id: 'intuition-direct-pairs', title: 'Why a set of direct pairs is enough' },
  { id: 'build-pairs', title: 'Store every pair in both orders' },
  { id: 'match-position', title: 'A position that matches' },
  { id: 'mismatch', title: 'The first position that fails' },
  { id: 'done', title: 'Every position matched' },
  { id: 'edge-length', title: 'Different lengths fail at once' },
  { id: 'edge-reversed-pair', title: 'A pair works in either order' },
  { id: 'edge-no-chaining', title: 'Pairs do not chain' },
  { id: 'edge-equal-words', title: 'Equal words need no pair' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We get two lists of words and a list of word pairs that are declared interchangeable. Line the two lists up by position. The sentences are similar when they have the same number of words and, at every position, the two words are either identical or appear together as one of the declared pairs.',
  'intuition-direct-pairs': 'Reason first: only direct pairs matter. If one word is paired with a second, and the second with a third, that does not make the first and third interchangeable. So no graph search is needed. Putting each pair into a set, once in each order, turns every position into a single constant-time lookup, and the scan can stop at the first position that fails.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-length': { input: { s1: ['red', 'car'], s2: ['red'], pairs: [] }, answer: false },
  'edge-reversed-pair': { input: { s1: ['quick', 'fox'], s2: ['fast', 'fox'], pairs: [['fast', 'quick']] }, answer: true },
  'edge-no-chaining': { input: { s1: ['cold'], s2: ['icy'], pairs: [['cold', 'cool'], ['cool', 'icy']] }, answer: false },
  'edge-equal-words': { input: { s1: ['sun', 'rise'], s2: ['sun', 'rise'], pairs: [] }, answer: true },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

// Narration is built from the numbers and words each frame records.
function narrate(frame, run) {
  const s1 = run?.s1 ?? [], s2 = run?.s2 ?? []
  const pairs = run?.input?.pairs ?? []
  switch (frame.phase) {
    case 'start':
      return `Before comparing anything, the ${plural(pairs.length, 'declared pair')} go into a set, each written both ways, so ${pairs.length ? `"${pairs[0][0]} ${pairs[0][1]}" and "${pairs[0][1]} ${pairs[0][0]}" are both stored` : 'the set stays empty and only identical words can match'}. The first sentence has ${plural(s1.length, 'word')} and the second has ${s2.length}.`
    case 'match':
      return frame.a === frame.b
        ? `Position ${frame.index}: both sentences hold "${frame.a}". Identical words always match, so the set is not even consulted. Move on to position ${frame.index + 1}.`
        : `Position ${frame.index}: "${frame.a}" against "${frame.b}". They differ, so we look up "${frame.a} ${frame.b}" in the set and find it. This position matches; move on.`
    case 'fail':
      if (frame.index === null) {
        return `The first sentence has ${plural(s1.length, 'word')} and the second has ${s2.length}. Some word would have no partner, so the answer is false without comparing a single position.`
      }
      return `Position ${frame.index}: "${frame.a}" against "${frame.b}". They differ, and "${frame.a} ${frame.b}" is not in the set. One failing position is enough, so the scan stops and the answer is false.`
    case 'done':
      return `All ${plural(s1.length, 'position')} passed, either with identical words or with a stored pair. The sentences are similar, so the answer is true.`
    default:
      return frame.message
  }
}

function beatsFor(frames, run, title, extra = {}) {
  return frames.map(frame => ({ title, narration: narrate(frame, run), frame, ...extra }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return beatsFor(trace.frames, trace, title, { run: trace })
  }
  const frames = run?.frames ?? []
  const pick = test => beatsFor(frames.filter(test), run, title)
  switch (id) {
    case 'build-pairs': return pick(f => f.phase === 'start')
    case 'match-position': return pick(f => f.phase === 'match')
    case 'mismatch': return pick(f => f.phase === 'fail')
    case 'done': return pick(f => f.phase === 'done')
    // Unknown scene id: show the whole run so the scene is never empty.
    default: return beatsFor(frames, run, title)
  }
}

// Positions before the current one already passed; the current one is the comparison.
function roleFor(frame, i, length) {
  if (frame.phase === 'done') return 'read'
  if (frame.index === null) return ''
  if (i === frame.index) return frame.ok ? 'match' : 'fail'
  return i < frame.index && i < length ? 'read' : ''
}

function Compare({ compare }) {
  if (!compare) return null
  return <p role="note" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} {String(compare.left.value)} {compare.op} {compare.right.label} {String(compare.right.value)}: {compare.verdict}
  </p>
}

function PairList({ pairs }) {
  if (!pairs.length) return <p><em>No declared pairs.</em></p>
  return <p aria-label="Declared pairs">Pairs: {pairs.map(([a, b]) => `${a} ~ ${b}`).join(', ')}</p>
}

function BeatPicture({ beat, run }) {
  const { frame } = beat
  const source = beat.run ?? run
  const s1 = source?.s1 ?? [], s2 = source?.s2 ?? []
  const active = frame.index ?? -1
  return <figure style={{ margin: 0 }}>
    <figcaption><strong>{frame.message}</strong></figcaption>
    <IndexedSequence label="First sentence" length={s1.length} active={active}
      valueAt={i => s1[i]} roleAt={i => roleFor(frame, i, s1.length)} />
    <IndexedSequence label="Second sentence" length={s2.length} active={active}
      valueAt={i => s2[i]} roleAt={i => roleFor(frame, i, s2.length)} />
    <PairList pairs={source?.input?.pairs ?? []} />
    <Compare compare={frame.compare} />
  </figure>
}

function describeInput(trace) {
  const { s1, s2, pairs } = trace.input
  return `first [${s1.join(', ')}], second [${s2.join(', ')}], pairs [${pairs.map(p => `(${p.join(', ')})`).join(', ')}]`
}

// Renders the beat chosen by the guided journey; falls back to listing every beat of the scene.
export default function LearningScenes({ scene, run, beat }) {
  if (beat) {
    return <section>
      <h3>{beat.title ?? sceneTitle(scene ?? {})}</h3>
      {beat.run && <p><em>This scene uses a separate authored input so the case can be seen on its own: {describeInput(beat.run)}.</em></p>}
      {beat.frame && <BeatPicture beat={beat} run={run} />}
      <p>{beat.narration}</p>
    </section>
  }
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  return <section>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own: {describeInput(beats[0].run)}.</em></p>}
    <ol>{beats.map((item, index) => <li key={index} style={{ marginBottom: 12 }}>
      {item.frame && <BeatPicture beat={item} run={run} />}
      <p>{item.narration}</p>
    </li>)}</ol>
  </section>
}
