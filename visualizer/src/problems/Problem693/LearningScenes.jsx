// Guided-story scenes for Binary Number with Alternating Bits. Every picture is drawn from a frame of
// buildTrace, so the highlighted bit pair, the comparison and the verdict match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids are declared here because storyGuide.json uses generic phase names.
export const SCENES = [
  { id: 'problem-goal', title: 'What alternating means' },
  { id: 'intuition-neighbours', title: 'Only neighbouring bits matter' },
  { id: 'build-start', title: 'Write the number in binary' },
  { id: 'build-pair', title: 'Compare each neighbouring pair' },
  { id: 'build-fail', title: 'A repeated bit stops the scan' },
  { id: 'done', title: 'Return the answer' },
  { id: 'edge-single-bit', title: 'A single bit has no pairs' },
  { id: 'edge-repeat-low', title: 'A repeat at the very end' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'Take a positive whole number and look at its binary digits, starting from the leading 1 (no padding zeros in front). We want to know whether the digits switch every time: 1, 0, 1, 0 and so on, with no two equal digits standing side by side.',
  'intuition-neighbours': 'Reason first: "always switching" is a statement about each digit and the one right before it. If every adjacent pair differs, the whole string alternates; if even one pair is equal, it does not. So one left-to-right pass comparing neighbours is enough, and the first equal pair lets us stop early.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-single-bit': { input: 1, answer: true },
  // 22 is 10110: the first pairs switch, then the two 1s near the low end repeat.
  'edge-repeat-low': { input: 22, answer: false },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

// Narration built only from fields the trace records.
function narrate(frame) {
  const { phase, bits, i } = frame
  if (phase === 'start') {
    const pairs = bits.length - 1
    return `The number is written in binary as ${bits}, which has ${bits.length} digit(s) and therefore ${pairs} neighbouring pair(s) to check.${pairs > 0 ? ' The scan starts with the second digit and compares it to the first.' : ' With only one digit there is nothing to compare, so the loop body never runs.'}`
  }
  if (phase === 'pair') {
    const left = pairs(bits, i)
    return `Digit ${i - 1} is ${bits[i - 1]} and digit ${i} is ${bits[i]}. They differ, so this pair keeps the switching pattern intact.${left > 0 ? ` ${left} pair(s) remain, so the loop moves one step right.` : ' This was the last pair.'}`
  }
  if (phase === 'fail') {
    return `Digit ${i - 1} and digit ${i} are both ${bits[i]}. Two equal neighbours mean the digits did not switch here, so the function returns false at once without looking at the rest.`
  }
  return `The loop reached the end of ${bits} without meeting an equal pair. Every neighbouring pair differs, so the digits alternate and the answer is true.`
}

function pairs(bits, i) {
  return bits.length - 1 - i
}

function toBeats(frames, title) {
  return frames.map(frame => ({ title, narration: narrate(frame), frame }))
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
    return toBeats(trace.frames, title).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  if (id === 'build-start') return toBeats(frames.filter(f => f.phase === 'start'), title)
  if (id === 'build-pair') return toBeats(frames.filter(f => f.phase === 'pair'), title)
  if (id === 'build-fail') return toBeats(frames.filter(f => f.phase === 'fail'), title)
  if (id === 'done') return toBeats(frames.filter(f => f.phase === 'done' || f.phase === 'fail'), title)
  // Unknown scene id: show the whole scan so the scene is never empty.
  return toBeats(frames, title)
}

function BitsPicture({ frame }) {
  const { bits, i, phase } = frame
  const size = 34
  const gap = 6
  const width = bits.length * (size + gap) + gap
  const height = size + 34
  return <svg role="img" aria-label={`Binary digits ${bits}`} width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: '100%' }}>
    {[...bits].map((bit, k) => {
      const x = gap + k * (size + gap)
      const inPair = i !== null && (k === i || k === i - 1)
      const checked = i !== null && k < i - 1
      const allDone = phase === 'done'
      const fill = inPair ? (phase === 'fail' ? '#c62828' : 'var(--primary, #0891b2)') : checked || allDone ? '#2e7d32' : 'var(--surface, #fff)'
      const text = inPair || checked || allDone ? '#fff' : 'currentColor'
      return <g key={k}>
        <rect x={x} y={4} width={size} height={size} rx="6" fill={fill} stroke="currentColor" strokeWidth="1.5" />
        <text x={x + size / 2} y={4 + size / 2 + 5} textAnchor="middle" fontSize="16" fill={text}>{bit}</text>
        <text x={x + size / 2} y={size + 24} textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.7">{k}</text>
      </g>
    })}
  </svg>
}

function BeatView({ beat }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <BitsPicture frame={frame} />
    {frame.compare && <p>{frame.compare.left.label} = {frame.compare.left.value} {frame.compare.op} {frame.compare.right.value} = {frame.compare.right.label}: {frame.compare.verdict}</p>}
    <p>Result: <output>{frame.result === null ? 'still checking' : frame.result ? 'true (alternating)' : 'false (not alternating)'}</output></p>
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input ({beats[0].run.input}) so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} />)}</ol>
  </>
}
