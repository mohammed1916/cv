// Guided-story scenes for Partition to K Equal Sum Subsets. Every picture is drawn from a frame of buildTrace,
// so the number being placed, the bucket sums and the pruned choices match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json yet, so the ids are declared here and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'Equal buckets' },
  { id: 'intuition-target', title: 'Every bucket has a fixed target' },
  { id: 'build-start', title: 'Compute the target, sort largest first' },
  { id: 'build-place', title: 'Place the next number in a bucket with room' },
  { id: 'build-undo', title: 'Backtrack from a dead end' },
  { id: 'done', title: 'Report the answer' },
  { id: 'edge-backtrack', title: 'A greedy start that has to be undone' },
  { id: 'edge-indivisible', title: 'The total does not divide by k' },
  { id: 'edge-too-big', title: 'One number is larger than the target' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We are handed a list of positive numbers and a count k. The question is whether every number can be dropped into one of k buckets so that all buckets end up with the same sum. Each number must be used exactly once.',
  'intuition-target': 'Reason first: the numbers are fixed, so their total is fixed. If k buckets share it equally, each must hold exactly total ÷ k. That turns a vague "make them equal" goal into a hard capacity per bucket. Placing big numbers first exposes impossible branches early, and two buckets with the same current sum are interchangeable, so trying only the first of them avoids repeating identical work.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-backtrack': { input: { nums: [3, 3, 2, 2, 2, 2], k: 2 }, answer: true },
  'edge-indivisible': { input: { nums: [2, 5, 4], k: 2 }, answer: false },
  'edge-too-big': { input: { nums: [9, 1, 2], k: 2 }, answer: false },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const sortedOf = input => [...input.nums].sort((a, b) => b - a)

// Choices the solver rejected between the previous frame and this one, read from the run's search tree.
function prunedSince(run, frames, index) {
  const tree = run?.tree ?? []
  const from = index > 0 ? frames[index - 1].treeCount : 0
  return tree.slice(from, frames[index].treeCount).filter(node => node.decision === 'pruned')
}

function startNarration(frame, run) {
  const total = run.input.nums.reduce((a, b) => a + b, 0)
  const order = sortedOf(run.input).join(', ')
  if (frame.target === null) return `The numbers add up to ${total}. Before searching, that total has to split into ${run.input.k} equal parts.`
  return `The numbers add up to ${total}, so each of the ${run.input.k} buckets must reach ${frame.target}. The numbers are taken in the order ${order}, largest first, and every bucket starts empty.`
}

function pruneSentence(pruned) {
  if (!pruned.length) return ''
  const items = pruned.map(node => `${node.choice} (${node.pruneReason})`)
  return ` Rejected without recursing: ${items.join('; ')}.`
}

function placeNarration(frame, run, pruned) {
  const value = sortedOf(run.input)[frame.index]
  const sum = frame.sums[frame.bucket]
  const room = frame.target - sum
  const status = room === 0 ? `bucket ${frame.bucket + 1} is now exactly full` : `bucket ${frame.bucket + 1} still has room for ${room} more`
  return `Number ${value} (position ${frame.index + 1} in sorted order) goes into bucket ${frame.bucket + 1}, bringing it to ${sum} of ${frame.target}, so ${status}.${pruneSentence(pruned)}`
}

function undoNarration(frame, run, pruned) {
  const value = sortedOf(run.input)[frame.index]
  const failed = pruned.length ? ` Below this choice the search ran out of options: ${pruned.map(node => `${node.choice} (${node.pruneReason})`).join('; ')}.` : ' Every deeper option had already been tried and undone.'
  return `Putting ${value} in bucket ${frame.bucket + 1} cannot lead to a full split.${failed} So ${value} comes back out, bucket ${frame.bucket + 1} returns to ${frame.sums[frame.bucket]}, and the next bucket is tried.`
}

function doneNarration(frame) {
  if (frame.compare && frame.target === null) return `${frame.message} Since ${frame.compare.left.value} is not 0, no search is needed: the answer is false.`
  if (frame.compare) return `${frame.message} That number would overflow any bucket on its own, so the answer is false without searching.`
  return frame.result
    ? `Every number has a bucket and each bucket sums to ${frame.target} (${frame.sums.join(', ')}), so the answer is true.`
    : 'Every placement was tried and undone without filling all buckets evenly, so the answer is false.'
}

function narrate(frame, run, pruned) {
  if (frame.phase === 'start') return startNarration(frame, run)
  if (frame.phase === 'place') return placeNarration(frame, run, pruned)
  if (frame.phase === 'undo') return undoNarration(frame, run, pruned)
  return doneNarration(frame)
}

function beatsFor(run, title, keep) {
  const frames = run?.frames ?? []
  const beats = []
  frames.forEach((frame, index) => {
    if (!keep(frame)) return
    const pruned = prunedSince(run, frames, index)
    beats.push({ title, narration: narrate(frame, run, pruned), frame, pruned })
  })
  return beats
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
    return beatsFor(trace, title, () => true).map(beat => ({ ...beat, run: trace }))
  }
  if (!run?.frames) return []
  if (id === 'build-start') return beatsFor(run, title, f => f.phase === 'start')
  if (id === 'build-place') return beatsFor(run, title, f => f.phase === 'place')
  if (id === 'build-undo') return beatsFor(run, title, f => f.phase === 'undo')
  if (id === 'done') return beatsFor(run, title, f => f.phase === 'done')
  // Unknown scene id: show the whole search so the scene is never empty.
  return beatsFor(run, title, () => true)
}

function NumberStrip({ sorted, frame }) {
  // Numbers before frame.index are already placed; frame.index is the one being moved.
  const placedUpTo = frame.phase === 'done' && frame.result ? sorted.length : frame.index ?? 0
  return <div role="list" aria-label="Numbers in descending order" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '6px 0' }}>
    {sorted.map((value, i) => {
      const active = i === frame.index
      const placed = frame.phase === 'place' ? i <= frame.index : i < placedUpTo
      const background = active ? (frame.phase === 'undo' ? '#b91c1c' : 'var(--primary, #7e22ce)') : placed ? '#2e7d32' : 'transparent'
      return <span role="listitem" key={i} style={{ minWidth: 28, textAlign: 'center', padding: '2px 6px', borderRadius: 4, border: '1px solid currentColor', background, color: active || placed ? '#fff' : 'inherit' }}>{value}</span>
    })}
  </div>
}

function BucketBars({ frame }) {
  const target = frame.target
  if (target === null || target === undefined) return null
  const width = 200
  return <svg role="img" aria-label={`Bucket sums against target ${target}`} width={width + 120} height={frame.sums.length * 28 + 8} style={{ maxWidth: '100%' }}>
    {frame.sums.map((sum, b) => {
      const y = 4 + b * 28
      const active = b === frame.bucket
      const full = sum === target
      const fill = active ? (frame.phase === 'undo' ? '#b91c1c' : 'var(--primary, #7e22ce)') : full ? '#2e7d32' : '#64748b'
      return <g key={b}>
        <text x="0" y={y + 15} fontSize="12" fill="currentColor">Bucket {b + 1}</text>
        <rect x="64" y={y} width={width} height="20" fill="none" stroke="currentColor" opacity="0.5" />
        <rect x="64" y={y} width={(width * sum) / target} height="20" fill={fill} />
        <text x={64 + width + 6} y={y + 15} fontSize="12" fill="currentColor">{sum} / {target}</text>
      </g>
    })}
  </svg>
}

function BeatView({ beat, input }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <NumberStrip sorted={sortedOf(input)} frame={frame} />
    <BucketBars frame={frame} />
    {frame.compare && <p>{frame.compare.left.label} <output>{frame.compare.left.value}</output> {frame.compare.op} {frame.compare.right.label} <output>{frame.compare.right.value}</output>: {frame.compare.verdict}</p>}
    {frame.phase === 'done' && <p>Answer: <output>{String(frame.result)}</output></p>}
    <p>{beat.narration}</p>
  </li>
}

const MAX_SHOWN = 60

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  const shown = pictured.slice(0, MAX_SHOWN)
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{shown.map((beat, index) => <BeatView key={index} beat={beat} input={(beat.run ?? run).input} />)}</ol>
    {pictured.length > shown.length && <p>Showing the first {shown.length} of {pictured.length} steps of this kind.</p>}
  </>
}
