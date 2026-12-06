// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

const SAMPLE_TEXT = '{"nums":[1,2,5],"n":20}'
const SHOWN_VALUES = 40

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-large-only', label: 'One large number, target 1', input: '{"nums":[10000],"n":1}' },
  { sceneId: 'edge-all-covered', label: 'Numbers already cover the target', input: '{"nums":[1,2,3],"n":6}' },
]

// Implementation scenes show the trace frames that match one line group of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-use': frame => frame.phase === 'consume',
  'impl-patch': frame => frame.phase === 'patch',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with miss = 1, the index at the first number, and zero patches. Nothing is covered yet, so miss is the smallest value that still needs a sum.',
  'impl-use': 'The loop first checks whether the next number is at most miss, and if so the number is used with no patch. Using it adds its value to miss and moves the index forward.',
  'impl-patch': 'When the next number is too large or none remain, the else branch adds miss as a patch. That patch doubles miss, and the loop checks the bound again.',
  'impl-done': 'The loop stops because miss is past n, so every value through n is covered. The function returns the patch count.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with a sorted array nums of positive integers and a bound n. The output is the fewest values that must be added to nums so that every whole number from 1 through n is a sum of some chosen numbers. Each number can be used at most once in a sum.',
  'expected-answer': 'The answer is a count of added values, not the values themselves. The goal is to pick as few as possible while every target from 1 to n becomes a subset sum. If the list already covers everything, the answer is 0.',
  'req-sorted-order': 'The list is sorted in ascending order, and the method reads it from left to right with one index. A number can only help once every smaller value is already covered, so reading in order never skips a useful number. Numbers too large for the current gap wait, and the index never moves back.',
  'req-covered-prefix': 'Keep miss, the smallest value that cannot be made yet. Every value from 1 through miss minus 1 is reachable, and that covered prefix is what the method extends. The loop continues while miss is at most n.',
  'edge-large-only': 'With nums equal to [10000] and n equal to 1, the only number is far above the target. It cannot help cover 1, so one patch of 1 is needed. A value larger than miss is never used directly.',
  'edge-all-covered': 'With nums equal to [1, 2, 3] and n equal to 6, each number is at most the covered prefix when it is reached. Coverage grows through 6 without any patch. The answer is 0, so the loop never adds a value.',
  'intuition-use-when-fits': 'A sorted number no larger than miss extends the covered prefix by its own value, with no extra patch. Using it is never worse than patching, because it adds coverage for free. Only when the next number is too large does a patch become necessary.',
  'intuition-doubling': 'When no remaining number fits under miss, adding miss itself is the best choice. Every sum that already exists can be combined with miss, so the covered prefix doubles. Doubling means the number of patches grows only logarithmically in n.',
  'alt-try-subsets': 'One option is to try every set of values to add and check which ones cover 1 through n. The number of candidate sets grows exponentially, so this is far too slow for large n. It proves the answer but does not scale.',
  'alt-patch-one-at-a-time': 'Another idea is to always add the value 1 until the target is covered. This is correct but not minimal, and it can need up to n patches even when the list covers most of the range. The greedy rule avoids that waste.',
  'chosen-strategy': 'The method keeps one index into the sorted list and one miss value. Each step either uses the next number or adds miss as a patch, so it takes one pass plus a few doublings. The time is O(m + log n) and the extra space is O(1).',
}

// The frame each picture shows. Implementation scenes show their own line group; others show the decision they describe.
const FRAME_TESTS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-use': frame => frame.phase === 'consume',
  'impl-patch': frame => frame.phase === 'patch',
  'impl-done': frame => frame.phase === 'done',
  'req-covered-prefix': frame => frame.phase === 'consume',
  'intuition-use-when-fits': frame => frame.phase === 'consume',
  'intuition-doubling': frame => frame.phase === 'patch',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

// Picks the frame a scene draws. It uses the walkthrough's own run when that run reaches the frame,
// and otherwise uses the authored sample run.
function pickSource(run, sceneId) {
  const test = FRAME_TESTS[sceneId] ?? (frame => frame.phase === 'done')
  const own = run?.frames?.find(test)
  if (own) return { frame: own, input: run.input }
  const sample = traceFor(SAMPLE_TEXT)
  return { frame: sample.frames.find(test), input: sample.input }
}

const CELL = {
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 26, textAlign: 'center',
  fontFamily: 'monospace', borderRadius: 6, padding: '3px 6px', border: '1px solid var(--border)',
}

// Values 1 to n, drawn up to a fixed limit. Covered values are filled, and the miss value is outlined.
function ValueStrip({ frame, n }) {
  const shown = Math.min(n, SHOWN_VALUES)
  const values = Array.from({ length: shown }, (_, k) => k + 1)
  return <div aria-label={`Values 1 to ${shown} of ${n}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 3, margin: '8px 0' }}>
    {values.map(value => {
      const covered = value <= frame.covered
      const hot = value === frame.miss
      return <span key={value} style={{
        ...CELL,
        background: covered ? 'var(--primary)' : 'var(--surface)',
        color: covered ? 'var(--on-primary, #fff)' : 'var(--text)',
        fontWeight: hot ? 700 : 400,
        outline: hot ? '2px solid var(--primary)' : 'none',
      }}>{value}</span>
    })}
    {n > SHOWN_VALUES && <small>and up to {n}</small>}
  </div>
}

// The sorted input. Used numbers are faded, and the number at the index is the next one to consider.
function NumberRow({ nums, frame }) {
  return <div aria-label="Sorted numbers" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const used = index < frame.index
      const next = index === frame.index
      return <span key={index} style={{
        ...CELL,
        background: next ? 'var(--primary)' : 'var(--surface)',
        color: next ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: used ? 0.45 : 1,
      }}>
        <span>{value}</span>
        {next && <small>next</small>}
        {used && <small>used</small>}
      </span>
    })}
  </div>
}

export default function LearningScenes({ scene, run }) {
  const edge = edgeExamples.find(item => item.sceneId === scene.id)
  const source = edge ? { frame: traceFor(edge.input).frames.at(-1), input: traceFor(edge.input).input } : pickSource(run, scene.id)
  if (!source?.frame) return <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>
  const { frame, input } = source
  return <section aria-label="Scene visual">
    {edge && <p><strong>{edge.label}</strong></p>}
    <ValueStrip frame={frame} n={input.n} />
    <NumberRow nums={input.nums} frame={frame} />
    <p>miss = <output>{frame.miss}</output>, covered through <output>{Math.min(frame.covered, input.n)}</output> of {input.n}, patches <output>{frame.patches}</output>.</p>
    <p>Patches added: {frame.patchValues.length === 0 ? 'none yet' : frame.patchValues.join(', ')}</p>
    {edge && <p>Result for this example: <output>{frame.patches}</output></p>}
  </section>
}
