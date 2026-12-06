// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
// The frames carry: seen (the nums1 set), result (the output set so far), index, value and phase.
import { buildTrace, parseInput } from './algorithm.js'

// Own sample inputs for the edge scenes. They are not copied from the problem statement.
const EDGE_INPUTS = {
  'edge-empty-first': { label: 'nums1 is empty', input: '{"nums1": [], "nums2": [5, 6]}' },
  'edge-repeats': { label: 'Repeated matches', input: '{"nums1": [3, 7, 7], "nums2": [7, 7, 1, 3, 3]}' },
  'edge-no-overlap': { label: 'No shared value', input: '{"nums1": [2, 4], "nums2": [1, 3, 5]}' },
}

const SCENE_TEXT = {
  'input-output': 'The input is an object with two arrays, nums1 and nums2, of integers from 0 to 1000. The output is the list of distinct values that appear in both arrays. The order of the output does not matter.',
  'expected-answer': 'A value belongs in the answer when it appears in nums1 and also in nums2. Each value is kept once, however many times it repeats.',
  'req-set-membership': 'A hash set answers "is this value present?" in about one step. Building the set from nums1 once means nums2 is never searched again from the start.',
  'impl-build-set': 'Put every value of nums1 into a set. The set keeps each distinct value once, and the result starts empty.',
  'impl-scan': 'Read the next value of nums2 and ask whether the set holds it. The answer decides between a match and a skip.',
  'impl-hit': 'The value is in the set, so it joins the result. A value already in the result changes nothing, which keeps the result free of duplicates.',
  'impl-miss': 'The value is not in the set, so no array holds it in both places. Skip it and move to the next value.',
  'impl-done': 'Every value of nums2 has been checked, so the result set holds the answer. It is returned as a list.',
  'edge-empty-first': 'When nums1 is empty the set is empty, so every value of nums2 is a miss and the answer is empty.',
  'edge-repeats': 'Values repeat in both arrays. The first match adds the value and later matches of the same value leave the result unchanged.',
  'edge-no-overlap': 'When the arrays share no value, every check is a miss and the result never grows.',
  'chosen-strategy': 'The set method makes one pass over nums2 after one pass over nums1, so it takes O(n + m) time. Comparing every pair of values would take O(n * m) time.',
}

// Frame-driven scenes: each one shows the frames of one phase, in order.
const FRAME_PHASE = {
  'impl-build-set': 'init',
  'impl-scan': 'scan',
  'impl-hit': 'hit',
  'impl-miss': 'miss',
  'impl-done': 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-build-set': 'Put every value of nums1 into a set.',
  'impl-scan': 'Read the next value of nums2 and test it against the set.',
  'impl-hit': 'The value is in the set: add it to the result.',
  'impl-miss': 'The value is not in the set: skip it.',
  'impl-done': 'Return the result as a list.',
}

const CHIP = {
  base: { display: 'inline-block', minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '3px 8px', borderRadius: 999, border: '1px solid var(--border)' },
  set: { background: '#e0f2fe', color: '#075985', borderColor: '#38bdf8' },
  hit: { background: '#fde68a', color: '#0f172a', borderColor: '#f59e0b', fontWeight: 700 },
  out: { background: '#dcfce7', color: '#14532d', borderColor: '#22c55e' },
  miss: { background: '#fee2e2', color: '#0f172a', borderColor: '#f87171' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
}

const row = { display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0', minHeight: 30 }

function Chips({ label, values, style = 'plain', empty = 'none' }) {
  return <div aria-label={label} style={row}>
    {values.length === 0 ? <em>{empty}</em> : values.map((v, i) => <span key={`${v}-${i}`} style={{ ...CHIP.base, ...CHIP[style] }}>{v}</span>)}
  </div>
}

// The nums2 strip: the current cell is outlined, earlier cells are faded, and its state shows the decision.
function Scan({ nums2, index, outcome }) {
  return <div aria-label="Scan of nums2" style={row}>
    {nums2.map((v, i) => {
      const current = i === index
      const style = {
        ...CHIP.base,
        ...(current ? (outcome === 'hit' ? CHIP.hit : outcome === 'miss' ? CHIP.miss : CHIP.plain) : CHIP.plain),
        opacity: i < index ? 0.5 : 1,
        outline: current ? '3px solid #0284c7' : 'none',
      }
      return <span key={i} style={style}>{v}<small style={{ display: 'block', fontSize: '0.7em' }}>{i}</small></span>
    })}
  </div>
}

// Repeat check: a hit whose value was already in the result before this frame.
function isRepeat(frames, frame) {
  const i = frames.indexOf(frame)
  if (i <= 0) return false
  return frames[i - 1].result.includes(frame.value)
}

// Uses the run the walkthrough supplies, or a sample run when the scene needs a case the run lacks.
function sampleRun(scene, run) {
  const edge = EDGE_INPUTS[scene.id]
  if (edge) return { run: buildTrace(parseInput(edge.input)), label: edge.label }
  return { run, label: null }
}

function ImplementationScene({ id, run }) {
  const wanted = FRAME_PHASE[id]
  const frames = run.frames.filter(frame => frame.phase === wanted)
  if (!frames.length) return <p>This step is not needed for the current input.</p>
  const first = frames[0]
  if (id === 'impl-build-set') {
    return <>
      <p>Set built from nums1: {first.seen.length} distinct value{first.seen.length === 1 ? '' : 's'}.</p>
      <Chips label="Set from nums1" values={run.input.nums1} style="plain" empty="nums1 is empty" />
      <Chips label="Set contents" values={first.seen} style="set" empty="empty set" />
      <Chips label="Result" values={[]} empty="result starts empty" />
    </>
  }
  if (id === 'impl-scan') {
    const last = frames[frames.length - 1]
    return <>
      <Scan nums2={run.input.nums2} index={last.index} outcome="scan" />
      <Chips label="Set contents" values={last.seen} style="set" />
      <p>Each step asks: is <output>{last.value}</output> in the set?</p>
    </>
  }
  if (id === 'impl-hit') {
    const last = frames[frames.length - 1]
    const repeat = isRepeat(run.frames, last)
    return <>
      <Scan nums2={run.input.nums2} index={last.index} outcome="hit" />
      <Chips label="Result" values={last.result} style="out" />
      <p>{repeat ? <>{last.value} is already in the result, so nothing changes.</> : <>{last.value} joins the result.</>}</p>
    </>
  }
  if (id === 'impl-miss') {
    const last = frames[frames.length - 1]
    return <>
      <Scan nums2={run.input.nums2} index={last.index} outcome="miss" />
      <Chips label="Set contents" values={last.seen} style="set" />
      <p><output>{last.value}</output> is not in the set, so it is skipped.</p>
    </>
  }
  // impl-done
  return <>
    <Chips label="Final result" values={run.result} style="out" empty="no shared values" />
    <p>Returned as a list: <output>[{run.result.join(', ')}]</output></p>
  </>
}

function EdgeScene({ scene, run }) {
  const { run: sample, label } = sampleRun(scene, run)
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{label}</strong>: nums1 {JSON.stringify(sample.input.nums1)}, nums2 {JSON.stringify(sample.input.nums2)}</p>
    <Chips label="Set from nums1" values={sample.input.nums1} empty="nums1 is empty" />
    <Chips label="Final result" values={last.result} style="out" empty="no shared values" />
    <p>Result for this example: <output>[{sample.result.join(', ')}]</output></p>
  </section>
}

function Outcome({ run }) {
  return <>
    <Chips label="Input nums1" values={run.input.nums1} empty="nums1 is empty" />
    <Chips label="Input nums2" values={run.input.nums2} empty="nums2 is empty" />
    <p>Result for the current input: <output>[{run.result.join(', ')}]</output></p>
  </>
}

// Scene ids are the contract for the guided tutorial. Each scene draws one decision from the run.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = FRAME_PHASE[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (FRAME_PHASE[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <ImplementationScene id={id} run={run} />
  </>
  if (EDGE_INPUTS[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeScene scene={scene} run={run} />
  </>
  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>
  if (id === 'req-set-membership' || id === 'chosen-strategy') return <p>{SCENE_TEXT[id]}</p>
  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
