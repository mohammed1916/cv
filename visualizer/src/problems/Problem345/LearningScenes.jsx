// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample input for the edge scenes. The narration is original wording.
import { VOWELS, buildTrace, parseInput } from './algorithm.js'

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'expected-answer'] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: ['req-vowel-only', 'req-case', 'edge-no-vowels', 'edge-single-vowel'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['intuition-two-ends', 'intuition-skip'] },
  { id: 'alternatives', label: 'Alternatives', title: 'Explore approaches', scenes: ['alt-collect-reverse'] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: ['chosen-strategy'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-move', 'impl-swap', 'impl-advance', 'impl-finish'] },
]

// Authored sample inputs. None of them is taken from a problem statement.
const SAMPLE_INPUT = 'orange'
const EDGE_EXAMPLES = {
  'req-case': { label: 'Case moves with the letter', input: 'Oa' },
  'edge-no-vowels': { label: 'No vowels', input: 'sky' },
  'edge-single-vowel': { label: 'One vowel', input: 'cat' },
}

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-move': frame => frame.phase === 'move_left' || frame.phase === 'move_right',
  'impl-swap': frame => frame.phase === 'found' || frame.phase === 'swap',
  'impl-advance': frame => frame.phase === 'advance',
  'impl-finish': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with left at the first index and right at the last index. The loop runs while left is still before right.',
  'impl-move': 'When a pointer lands on a consonant, it steps inward. The inner loops keep stepping until each pointer rests on a vowel or the pointers meet.',
  'impl-swap': 'When both pointers sit on vowels and left is still before right, the two vowels are exchanged. Nothing else in the string changes.',
  'impl-advance': 'After a swap, both pointers move one step inward so the next vowel pair can be searched for.',
  'impl-finish': 'When left and right have met, no vowel pair is left. The character array is joined into the answer.',
}

// Narration for every non-implementation scene. Each beat is a few sentences.
const SCENE_TEXT = {
  'input-output': 'The input is one string of printable ASCII characters. The output is the same string with only its vowels reordered: the first vowel trades places with the last, the second with the second-to-last, and so on. Every other character stays where it is.',
  'expected-answer': 'The answer depends only on the vowel letters. If the string has vowels, they appear in reverse order in the result. If it has none, the output equals the input.',
  'req-vowel-only': 'Only a, e, i, o, u and their uppercase forms count as vowels here. Consonants, digits, spaces and punctuation are never moved, so they keep their indices. The cells below come from the current input, with vowels shaded.',
  'req-case': 'A vowel keeps its own case when it moves. In the example, the uppercase O and the lowercase a trade places, so the result reads with the lowercase letter first. Case never changes; only positions do.',
  'edge-no-vowels': 'With no vowels there is nothing to exchange. Both pointers move past letters that are not vowels until they meet, and the output equals the input. The letter y is treated as a consonant.',
  'edge-single-vowel': 'A single vowel has no partner, so no swap happens. The pointers meet on it or pass it, and the result is the input unchanged.',
  'intuition-two-ends': 'Reversing the vowel order means the outermost vowels must trade first. Two pointers start at both ends, so the first pair they find is the outermost pair. After a swap, the next outer pair is the next candidate.',
  'intuition-skip': 'A pointer that lands on a consonant simply steps inward. Consonants never need to be compared or moved, so skipping them keeps the whole job to one inward pass over the string.',
  'alt-collect-reverse': 'Another method collects all vowels into a list, reverses that list, and writes the letters back into the vowel positions in order. It is also O(n) time, but it needs a second pass to write the letters back and an extra list of vowels.',
  'chosen-strategy': 'The code uses two pointers and swaps directly in the character array. It makes one inward pass, handles each vowel with at most one swap, and needs no separate list of vowels.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Character cells. Shaded cells are vowels; pair cells are the vowels being swapped; swapped cells already moved.
function Cells({ chars, left = null, right = null, swapped = [], pair = [] }) {
  return <div aria-label="Characters" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {chars.map((ch, index) => {
      const vowel = VOWELS.has(ch)
      const inPair = pair.includes(index)
      const done = swapped.includes(index)
      const tags = [index === left ? 'L' : '', index === right ? 'R' : ''].filter(Boolean).join('/')
      const background = inPair ? 'var(--primary)' : done ? 'var(--surface-2, #dcfce7)' : vowel ? 'var(--surface-2, #dbeafe)' : 'var(--surface)'
      return <span key={index} style={{
        display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 30, fontFamily: 'monospace',
        padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', background,
        color: inPair ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: vowel ? 700 : 400,
        opacity: vowel || inPair || done ? 1 : 0.6,
      }}>
        <span>{ch === ' ' ? '␣' : ch}</span>
        <small style={{ fontSize: '0.7em' }}>{tags || index}</small>
      </span>
    })}
  </div>
}

// Finds the frame a scene should show: the frame from the walkthrough beat, else the first match in the run,
// else the same step from an authored sample run.
function pickFrame(run, filter, beat) {
  if (beat?.frame) return { frame: beat.frame, note: '' }
  const own = run?.frames?.find(filter)
  if (own) return { frame: own, note: '' }
  const sample = buildTrace(parseInput(SAMPLE_INPUT))
  return { frame: sample.frames.find(filter), note: `The current input does not reach this step, so the picture uses the sample "${SAMPLE_INPUT}".` }
}

// Runs one authored example and shows its input cells and result.
function ExampleRow({ input, label }) {
  const trace = buildTrace(parseInput(input))
  return <section aria-label={label}>
    <p><strong>{label}</strong></p>
    <Cells chars={[...input]} />
    <p>Result for this example: <output>{trace.result}</output></p>
  </section>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  const filter = IMPLEMENTATION_FILTERS[id]
  if (filter) {
    const { frame, note } = pickFrame(run, filter, beat)
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <Cells chars={frame.chars} left={frame.left} right={frame.right} swapped={frame.swapped} pair={frame.pair ?? []} />
      <p>{frame.message}</p>
      {note && <p><em>{note}</em></p>}
    </>
  }

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <p>Result for the current input: <output>{run.result}</output></p>}
  </>

  if (id === 'req-vowel-only') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run?.frames?.[0] && <Cells chars={run.frames[0].chars} />}
  </>

  if (EDGE_EXAMPLES[id]) return <>
    <p>{SCENE_TEXT[id] ?? scene.title}</p>
    <ExampleRow input={EDGE_EXAMPLES[id].input} label={EDGE_EXAMPLES[id].label} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
