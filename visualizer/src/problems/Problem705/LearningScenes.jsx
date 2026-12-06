// Guided-story scenes for Design HashSet. Every picture is a frame produced by buildTrace, so the
// highlighted bucket, its chain before and after, and each contains answer match the solver exactly.
import { buildTrace } from './algorithm.js'
import HashSetBucketsView from './HashSetBucketsView'

// Scene ids. This folder has no storyGuide.json, so the ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What the structure must do' },
  { id: 'intuition-buckets', title: 'Why split keys into buckets' },
  { id: 'build-start', title: 'Ten empty buckets' },
  { id: 'build-add', title: 'add: append to one bucket unless present' },
  { id: 'build-remove', title: 'remove: delete from one bucket if present' },
  { id: 'build-contains', title: 'contains: scan one bucket and answer' },
  { id: 'done', title: 'Return the recorded answers' },
  { id: 'edge-collision', title: 'Different keys sharing a bucket' },
  { id: 'edge-duplicate', title: 'Adding twice, removing what is absent' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(s => [s.id, s.title]))

const TEXT = {
  'problem-goal': 'We are building our own set of non-negative integers without using a built-in set. It must support three requests: put a key in, take a key out, and report whether a key is currently stored. A key is stored at most once, and the answers to the membership questions are collected in order.',
  'intuition-buckets': 'Reason first: scanning one long list for every request would get slow as the set grows. Instead, the last digit of the key (key mod 10) picks one of ten short lists. Any request for that key only ever has to look in that one list, because the same key always lands in the same place. Keys that share a last digit simply sit together in the same list.',
}

// Authored inputs (not from the problem statement); each expected answer list is checked against the solver.
const EDGE_CASES = {
  'edge-collision': { input: [['add', 7], ['add', 27], ['add', 307], ['remove', 27], ['contains', 7], ['contains', 27]], answer: [true, false] },
  'edge-duplicate': { input: [['add', 50], ['add', 50], ['remove', 9], ['contains', 50], ['remove', 50], ['contains', 50]], answer: [true, false] },
}

const list = keys => `[${keys.join(', ')}]`

function opNarration(f) {
  const route = `${f.key} mod 10 = ${f.bucket}, so only bucket ${f.bucket} is examined; it held ${list(f.bucketBefore)}.`
  if (f.phase === 'add') return f.changed
    ? `${route} ${f.key} was not in it, so it is appended and the bucket becomes ${list(f.buckets[f.bucket])}.`
    : `${route} ${f.key} is already there, and a set keeps each key once, so nothing changes.`
  if (f.phase === 'remove') return f.changed
    ? `${route} ${f.key} is found and deleted, leaving ${list(f.buckets[f.bucket])}.`
    : `${route} ${f.key} is not in it, so there is nothing to delete and the set is unchanged.`
  return `${route} ${f.returned ? `${f.key} is in that list, so true is recorded.` : `${f.key} is not in that list, so false is recorded; no other bucket could hold it.`}`
}

function narrate(f) {
  if (f.phase === 'start') return 'All ten buckets start empty. From now on each request computes key mod 10 and touches only that bucket.'
  if (f.phase === 'done') {
    const answers = (f.log ?? []).filter(x => x.name === 'contains').map(x => String(x.returned))
    return `Every request has been applied. The membership answers, in the order they were asked, are ${list(answers)}.`
  }
  return opNarration(f)
}

const beatsOf = (frames, title) => frames.map(frame => ({ title, narration: narrate(frame), frame }))

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = SCENE_TITLES[id] ?? scene?.title ?? id ?? 'Walkthrough'
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (JSON.stringify(trace.result) !== JSON.stringify(answer)) throw new Error(`Edge scene ${id} expects ${JSON.stringify(answer)}, solver gives ${JSON.stringify(trace.result)}`)
    return beatsOf(trace.frames, title).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  const phase = { 'build-start': 'start', 'build-add': 'add', 'build-remove': 'remove', 'build-contains': 'contains', done: 'done' }[id]
  if (phase) return beatsOf(frames.filter(f => f.phase === phase), title)
  return beatsOf(frames, title)
}

function BeatView({ beat }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <HashSetBucketsView step={frame} />
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, i) => <p key={i}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, i) => <BeatView key={i} beat={beat} />)}</ol>
  </>
}
