// Guided-story scenes for Minimum Window Subsequence. Every picture is a frame produced by buildTrace,
// so the highlighted character, the start table and the best window match the solver exactly.
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace } from './algorithm.js'

// Scene ids. storyGuide.json has no guided tutorial, so the ids are declared here and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are looking for' },
  { id: 'intuition-start-table', title: 'Why remember only where each match began' },
  { id: 'build-start', title: 'Start with an empty table' },
  { id: 'match-advance', title: 'A matching character copies the start forward' },
  { id: 'scan-skip', title: 'A character that matches nothing changes nothing' },
  { id: 'window-improve', title: 'A complete match gives a candidate window' },
  { id: 'window-kept', title: 'A window that is not shorter is ignored' },
  { id: 'done', title: 'Return the shortest window' },
  { id: 'edge-order-matters', title: 'The letters must appear in order' },
  { id: 'edge-repeated-letters', title: 'Repeated target letters need separate characters' },
  { id: 'edge-leftmost-tie', title: 'Equal-length windows keep the leftmost' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We have a long string and a short pattern. We want the shortest contiguous piece of the long string in which the pattern\'s letters can be picked out in order, possibly with other letters in between. If several pieces share the shortest length we return the one that begins first; if no piece works the answer is the empty string.',
  'intuition-start-table': 'Reason first: a window that ends at the current character is shortest when its start is as late as possible. So for each prefix of the pattern we only keep one number, the position where the latest match of that prefix began. When a character matches pattern letter j, the match for prefix j can begin wherever the match for prefix j - 1 began. Walking j from the end of the pattern to the front means each character is used for at most one letter in a single step.',
}

// Authored edge inputs (not from the problem statement). Each expected result is checked against the solver.
const EDGE_CASES = {
  'edge-order-matters': { input: { s1: 'ba', s2: 'ab' }, result: '' },
  'edge-repeated-letters': { input: { s1: 'aba', s2: 'aa' }, result: 'aba' },
  'edge-leftmost-tie': { input: { s1: 'abxab', s2: 'ab' }, result: 'ab' },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const startText = (frame, s2) => s2.split('').map((ch, j) => `${ch}:${frame.start[j]}`).join(', ')

// Narration combines the trace's own reason (frame.why) with the table state the frame records.
function narrate(frame, run) {
  const s2 = run?.input?.s2 ?? ''
  if (frame.phase === 'start' || frame.phase === 'done') return frame.why
  return `${frame.why} Start table now: ${startText(frame, s2)}.`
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
    const { input, result } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== result) throw new Error(`Edge scene ${id} expects "${result}", solver gives "${trace.result}"`)
    return beatsFor(trace.frames, trace, title, { run: trace })
  }
  const frames = run?.frames ?? []
  const pick = test => beatsFor(frames.filter(test), run, title)
  switch (id) {
    case 'build-start': return pick(f => f.phase === 'start')
    case 'match-advance': return pick(f => f.phase === 'match' && !f.compare)
    case 'scan-skip': return pick(f => f.phase === 'scan' && !f.compare)
    case 'window-improve': return pick(f => f.phase === 'improve')
    case 'window-kept': return pick(f => f.compare && f.compare.op === '>=')
    case 'done': return pick(f => f.phase === 'done')
    // Unknown scene id: show the whole run so the scene is never empty.
    default: return beatsFor(frames, run, title)
  }
}

function roleAt(frame, i) {
  const best = frame.best
  if (best && i === best[0]) return 'l'
  if (best && i === best[1]) return 'r'
  if (best && i > best[0] && i < best[1]) return 'window'
  if (i === frame.i && frame.phase !== 'done') return 'now'
  return ''
}

function Compare({ compare }) {
  if (!compare) return null
  return <p role="note" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}: {compare.verdict}
  </p>
}

function BeatPicture({ beat, run }) {
  const { frame } = beat
  const input = (beat.run ?? run)?.input
  if (!input) return null
  const matched = new Set(frame.matched ?? [])
  return <figure style={{ margin: 0 }}>
    <figcaption><strong>{frame.message}</strong></figcaption>
    <IndexedSequence label="s1 (current character and best window marked)" length={input.s1.length}
      active={frame.phase === 'done' ? -1 : frame.i} valueAt={i => input.s1[i]} roleAt={i => roleAt(frame, i)} />
    <RecordStateTable label="Where the latest match of s2[0..j] began" columns={['j', 's2[j]', 'start', 'advanced']}
      rows={input.s2.split('').map((ch, j) => ({ j, 's2[j]': ch, start: frame.start[j], advanced: matched.has(j) ? 'yes' : '' }))} activeRow={-1} />
    <Compare compare={frame.compare} />
    <p>Best window: <output>{frame.best ? `"${input.s1.slice(frame.best[0], frame.best[1] + 1)}" at ${frame.best[0]}..${frame.best[1]}` : 'none yet'}</output></p>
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
