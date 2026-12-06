// Guided-story scenes for Cracking the Safe. Every picture is drawn from frames of buildTrace,
// so the current node, the password being taken, the used-password set and the answer match the solver.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json, so the ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What string we are building' },
  { id: 'intuition-graph', title: 'Passwords as edges between short strings' },
  { id: 'build-start', title: 'Start at the all-zero node' },
  { id: 'build-visit', title: 'Take an unused password' },
  { id: 'build-skip', title: 'A node with no unused password left' },
  { id: 'build-emit', title: 'Write a digit while backing out' },
  { id: 'done', title: 'Close the string and return it' },
  { id: 'edge-one-symbol', title: 'Only one symbol in the alphabet' },
  { id: 'edge-width-one', title: 'Passwords of width one' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'A lock accepts codes of a fixed width n, each digit drawn from 0 to k-1, and it checks the last n digits typed after every key press. We want the shortest string of key presses that is guaranteed to hit every possible code somewhere along the way. There are k^n codes, and each new key press can finish at most one new code, so no string can be shorter than k^n + n - 1 characters. The goal is to reach exactly that length.',
  'intuition-graph': 'Reason first: two consecutive codes in an optimal string overlap in n-1 digits. So treat every string of n-1 digits as a node, and every full code as an edge from its first n-1 digits to its last n-1 digits. Every node has exactly k edges leaving and k edges arriving, which guarantees a closed walk that uses each edge exactly once (an Eulerian cycle). Writing down the digit of each edge along that walk produces every code once with no wasted key presses. A depth-first search that records an edge only after everything beyond it is finished (Hierholzer\'s method) finds such a walk.',
}

// Authored edge inputs (not from the problem statement). Each answer is checked against the solver.
const EDGE_CASES = {
  'edge-one-symbol': { input: { n: 3, k: 1 }, answer: '000' },
  'edge-width-one': { input: { n: 1, k: 3 } },
}

const PHASE_BY_SCENE = {
  'build-start': 'start',
  'build-visit': 'visit',
  'build-skip': 'skip',
  'build-emit': 'emit',
  done: 'done',
}

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`

const show = node => (node ? `"${node}"` : 'the empty node')

// Narration for one frame, built only from fields the trace records.
function narrate(frame, n, k) {
  switch (frame.phase) {
    case 'start':
      return `The nodes are ${n === 1 ? 'just the empty string' : `the ${plural(k ** (n - 1), 'string')} of ${plural(n - 1, 'digit')}`}, and the ${plural(frame.total, 'code')} ${frame.total === 1 ? 'is the only edge' : 'are the edges'}. The search begins at ${show(frame.node)} with no code used and nothing written.`
    case 'visit': {
      const digit = frame.edge[frame.edge.length - 1]
      return `At ${show(frame.node)}, digit ${digit} forms code "${frame.edge}", which has not been used. It is marked (${frame.seen} of ${frame.total} now used) and the search moves to ${show(frame.edge.slice(1))}, at depth ${frame.depth + 1}. Nothing is written yet; the digit is recorded only when this branch finishes.`
    }
    case 'skip':
      return `At ${show(frame.node)}, the last digit tried gives code "${frame.edge}", already used, and so are the other codes leaving this node. This call has no more edges to follow, so it returns to the call that led here.`
    case 'emit': {
      const digit = frame.edge[frame.edge.length - 1]
      return `The branch through code "${frame.edge}" is finished, so its digit ${digit} is appended. The answer so far reads "${frame.ans}". Digits appear in the order branches finish, which is the cycle walked backwards; that still contains every code because reversing a cycle keeps each overlap.`
    }
    case 'done':
      return `${frame.total === 1 ? 'The only code is' : `All ${frame.total} codes are`} used. ${n === 1 ? 'Codes have width one, so no starting digits need to be added, giving' : `Appending ${plural(n - 1, 'zero')} (the starting node) supplies the digits the first code needs, giving`} "${frame.ans}" of length ${frame.ans.length} = ${k}^${n} + ${n} - 1, the shortest possible.`
    default:
      return frame.message
  }
}

// Builds beats for the kept frames. The used-code set at each frame is replayed from earlier visit frames.
function toBeats(run, keep, title) {
  const { n, k } = run.input
  const used = new Set()
  const beats = []
  run.frames.forEach(frame => {
    if (frame.phase === 'visit') used.add(frame.edge)
    if (!keep(frame)) return
    beats.push({ title, narration: narrate(frame, n, k), frame, used: [...used] })
  })
  return beats
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = SCENE_TITLES[id] ?? scene?.title ?? id
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (answer !== undefined && trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    if (trace.result.length !== input.k ** input.n + input.n - 1) throw new Error(`Edge scene ${id} has a non-minimal answer`)
    return toBeats(trace, () => true, title).map(beat => ({ ...beat, run: trace }))
  }
  if (!run?.input || !run.frames) return []
  const phase = PHASE_BY_SCENE[id]
  if (phase) return toBeats(run, f => f.phase === phase, title)
  // Unknown scene id: show the whole run so the scene is never empty.
  return toBeats(run, () => true, title)
}

// Every code of width n in counting order; used codes are filled and the current edge is outlined.
function allCodes(n, k) {
  const codes = []
  for (let v = 0; v < k ** n; v++) {
    let s = ''
    let x = v
    for (let i = 0; i < n; i++) { s = String(x % k) + s; x = Math.floor(x / k) }
    codes.push(s)
  }
  return codes
}

function CodeGrid({ n, k, used, edge }) {
  const set = new Set(used)
  const codes = allCodes(n, k)
  const small = codes.length > 64
  return <div role="list" aria-label="All codes; filled ones are used" style={{ display: 'flex', flexWrap: 'wrap', gap: 3, maxWidth: 520 }}>
    {codes.map(code => {
      const on = set.has(code)
      const current = code === edge
      return <span key={code} role="listitem" title={code} style={{ fontFamily: 'monospace', fontSize: small ? 9 : 12, padding: small ? '1px 2px' : '2px 5px', borderRadius: 4, border: current ? '2px solid var(--text)' : '1px solid var(--border)', background: on ? 'color-mix(in srgb, var(--primary) 30%, transparent)' : 'var(--surface2)', color: 'var(--text)', fontWeight: current ? 700 : 400 }}>{code}</span>
    })}
  </div>
}

// The current node and the code being considered, with the overlap shown digit by digit.
function EdgePicture({ frame }) {
  if (!frame.edge) return <output aria-label="Current node">Node: {show(frame.node)}</output>
  const target = frame.edge.slice(1)
  return <div aria-label="Current edge" style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', fontFamily: 'monospace' }}>
    <span style={{ padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6 }}>{frame.node || '(empty)'}</span>
    <span>{`--${frame.edge[frame.edge.length - 1]}-->`}</span>
    <span style={{ padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6 }}>{target || '(empty)'}</span>
    <span style={{ color: 'var(--text-muted)' }}>{`code "${frame.edge}"`}</span>
  </div>
}

function BeatView({ beat, input }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <EdgePicture frame={frame} />
    <CodeGrid n={input.n} k={input.k} used={beat.used} edge={frame.edge} />
    <p>Codes used <output>{frame.seen}</output> / {frame.total}; depth {frame.depth}; answer so far <output>{frame.ans ? `"${frame.ans}"` : '(empty)'}</output></p>
    <p>{beat.narration}</p>
  </li>
}

const SHOW_LIMIT = 10

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  const source = beats[0].run ?? run
  const shown = pictured.length > SHOW_LIMIT ? [...pictured.slice(0, SHOW_LIMIT - 1), pictured[pictured.length - 1]] : pictured
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>{`This scene uses a separate authored input (n = ${source.input.n}, k = ${source.input.k}) so the case can be seen on its own.`}</em></p>}
    {shown.length < pictured.length && <p><em>{`Showing the first ${SHOW_LIMIT - 1} of ${pictured.length} such steps and the last one.`}</em></p>}
    <ol>{shown.map((beat, index) => <BeatView key={index} beat={beat} input={source.input} />)}</ol>
  </>
}
