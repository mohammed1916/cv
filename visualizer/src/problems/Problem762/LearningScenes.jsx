// Guided-story scenes for Prime Number of Set Bits in Binary Representation.
// Every picture is drawn from a frame of buildTrace, so the binary digits, bit counts,
// prime verdicts and running count match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json, so the ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are counting' },
  { id: 'intuition-small-primes', title: 'Why a short list of primes is enough' },
  { id: 'build-prime-set', title: 'Fix the prime set' },
  { id: 'build-count', title: 'Count the 1 bits of each number' },
  { id: 'build-test', title: 'Test the bit count and update the total' },
  { id: 'done', title: 'Return the total' },
  { id: 'edge-one-bit', title: 'Powers of two never count' },
  { id: 'edge-same-count', title: 'Different numbers, same bit count' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))
const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19]

const TEXT = {
  'problem-goal': 'We walk through every whole number in a closed range. For each one we write it in base 2 and count how many digits are 1. A number is counted only when that count is itself a prime number. The answer is how many numbers in the range pass this test.',
  'intuition-small-primes': 'Reason first: the numbers are at most one million, which is below 2^20, so no number has more than 20 ones in binary. That means the bit count is always a small value from 1 to 20, and the only primes it could be are 2, 3, 5, 7, 11, 13, 17 and 19. Instead of running a primality test each time, we keep those eight values in a set and ask a single membership question per number.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  // 1, 2, 4, 8 each have a single 1 bit; 1 is not prime, so none of them count. 3, 5, 6, 7 do.
  'edge-one-bit': { input: { left: 1, right: 8 }, answer: 4 },
  // 9 = 1001, 10 = 1010, 12 = 1100 all have two 1 bits; 11 = 1011 has three.
  'edge-same-count': { input: { left: 9, right: 12 }, answer: 4 },
}

const PHASE_BY_SCENE = {
  'build-prime-set': 'start',
  'build-count': 'count',
  'build-test': 'test',
  done: 'done',
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`

// Narration for one frame, built only from fields the trace records.
function narrate(frame, run) {
  const x = frame.index >= 0 ? run.numbers[frame.index] : null
  switch (frame.phase) {
    case 'start':
      return `Before looking at any number, store the eight primes up to 19 in a set and start the count at 0. The range runs from ${run.input.left} to ${run.input.right}, which is ${plural(run.numbers.length, 'number')} to check.`
    case 'count':
      return `Take ${x}. In binary it is ${frame.binary}, and ${plural(frame.bits, 'digit')} of it ${frame.bits === 1 ? 'is' : 'are'} 1. That bit count, ${frame.bits}, is the value the prime test will look at. The count so far is still ${frame.count}.`
    case 'test':
      if (frame.isPrime) return `${frame.bits} is in the prime set, so ${x} qualifies. The count goes up by one to ${frame.count}.`
      return frame.bits === 1
        ? `${x} has a single 1 bit. One is not prime, so ${x} is skipped and the count stays at ${frame.count}.`
        : `${frame.bits} is not in the prime set (it has a divisor other than 1 and itself), so ${x} is skipped and the count stays at ${frame.count}.`
    case 'done':
      return `The loop has passed ${run.input.right}, so every number has been checked. ${plural(frame.count, 'number')} had a prime bit count, and that total is the answer.`
    default:
      return frame.message
  }
}

function toBeats(run, keep, title) {
  return run.frames.filter(keep).map(frame => ({ title, narration: narrate(frame, run), frame }))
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
    return toBeats(trace, f => f.phase !== 'count', title).map(beat => ({ ...beat, run: trace }))
  }
  if (!run?.input || !run?.frames) return []
  const phase = PHASE_BY_SCENE[id]
  if (phase) return toBeats(run, f => f.phase === phase, title).map(beat => ({ ...beat, run }))
  // Unknown scene id: show the whole run so the scene is never empty.
  return toBeats(run, () => true, title).map(beat => ({ ...beat, run }))
}

function BitStrip({ binary }) {
  const size = 22
  const width = binary.length * size + 2
  return <svg role="img" aria-label={`Binary digits ${binary}`} width={width} height={size + 18} viewBox={`0 0 ${width} ${size + 18}`} style={{ maxWidth: '100%' }}>
    {binary.split('').map((digit, i) => {
      const power = binary.length - 1 - i
      return <g key={i}>
        <rect x={1 + i * size} y={1} width={size} height={size} fill={digit === '1' ? '#7c3aed' : '#f1f5f9'} stroke="#94a3b8" />
        <text x={1 + i * size + size / 2} y={1 + size / 2 + 5} textAnchor="middle" fontSize="13" fill={digit === '1' ? '#fff' : '#334155'}>{digit}</text>
        <text x={1 + i * size + size / 2} y={size + 15} textAnchor="middle" fontSize="9" fill="#64748b">{power}</text>
      </g>
    })}
  </svg>
}

function PrimeChips({ bits, isPrime }) {
  return <p aria-label="Prime set">
    Prime set:{' '}
    {PRIMES.map(p => {
      const hit = bits === p && isPrime !== null
      return <span key={p} style={{ display: 'inline-block', minWidth: 22, textAlign: 'center', margin: '0 2px', padding: '1px 4px', borderRadius: 4, border: '1px solid #c4b5fd', background: hit ? '#16a34a' : '#ede9fe', color: hit ? '#fff' : '#4c1d95' }}>{p}</span>
    })}
    {bits !== null && isPrime === false && <span style={{ marginLeft: 6, color: '#b91c1c' }}>{bits} not in set</span>}
  </p>
}

function RangeRow({ run, frame }) {
  const shown = frame.phase === 'done' ? run.numbers.length : frame.phase === 'test' ? frame.index + 1 : Math.max(0, frame.index)
  if (run.numbers.length > 40) return null
  return <p aria-label="Range progress" style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
    {run.numbers.map((n, i) => {
      const decided = i < shown
      const ok = decided && PRIMES.includes(run.bitsOf[i])
      const active = i === frame.index && frame.phase !== 'done'
      return <span key={n} style={{ padding: '1px 5px', borderRadius: 4, border: active ? '2px solid #f59e0b' : '1px solid #cbd5e1', background: !decided ? '#fff' : ok ? '#dcfce7' : '#fee2e2' }}>{n}</span>
    })}
  </p>
}

function BeatView({ beat }) {
  const { frame, run } = beat
  const x = frame.index >= 0 ? run.numbers[frame.index] : null
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <RangeRow run={run} frame={frame} />
    {frame.binary && <><p>{x} in binary (digit positions are powers of two):</p><BitStrip binary={frame.binary} /></>}
    <PrimeChips bits={frame.bits} isPrime={frame.isPrime} />
    <p>Count so far: <output>{frame.count}</output></p>
    <p style={{ fontSize: '0.85em' }}>Purple squares are 1 bits. Green numbers had a prime bit count, red ones did not, and the amber outline marks the number in hand.</p>
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  const isEdge = beats[0].run && beats[0].run !== run
  return <>
    <h3>{beats[0].title}</h3>
    {isEdge && <p><em>This scene uses a separate authored range so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} />)}</ol>
  </>
}
