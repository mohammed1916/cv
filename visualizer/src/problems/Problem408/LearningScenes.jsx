// Scenes for the guided story. Every picture is drawn from frames of the same trace the walkthrough uses.
// When a scene's decision never happens in the learner's input, a sample run of our own shows it instead.
import { buildTrace } from './algorithm.js'
import AbbreviationMatchScene from './AbbreviationMatchScene'

const isDigit = ch => /[0-9]/.test(ch ?? '')

// Each scene picks the trace frames that show one decision on one line of the pseudocode.
export const SCENES = [
  {
    id: 'start',
    title: 'Start both pointers',
    line: 2,
    text: 'Both pointers begin at the front. The word pointer i tracks the word and the abbreviation pointer j tracks the abbreviation. Neither pointer ever moves backward.',
    matches: frame => frame.phase === 'init',
  },
  {
    id: 'check-digit',
    title: 'Digit starts a skip count',
    line: 4,
    text: 'When abbr[j] is a digit, the abbreviation is describing skipped letters, not matching one. The check sends the walk to the skip branch.',
    matches: (frame, input) => frame.phase === 'check' && isDigit(input.abbr[frame.j]),
  },
  {
    id: 'zero-skip',
    title: 'A leading zero is rejected',
    line: 5,
    text: 'A skip count cannot start with zero, because a zero would describe no skipped letters. The check returns false at this digit.',
    matches: frame => frame.phase === 'done' && frame.activeLine === 5,
  },
  {
    id: 'read-number',
    title: 'Read the whole digit run',
    line: 6,
    text: 'Consecutive digits form one number. Reading them as a single value keeps a count such as 12 from being split into a 1 and a 2.',
    matches: frame => frame.phase === 'read_number',
  },
  {
    id: 'skip-inside',
    title: 'Skip letters that stay inside the word',
    line: 7,
    text: 'The word pointer jumps past the skipped letters without comparing them. If the new index is still inside the word, the walk continues.',
    matches: frame => frame.phase === 'skip' && frame.compare?.op === '<=',
  },
  {
    id: 'skip-past-end',
    title: 'A skip that runs past the end',
    line: 8,
    text: 'If the skip lands beyond the last letter, the abbreviation claims more letters than the word has. No word can produce it, so the check returns false.',
    matches: frame => frame.phase === 'skip' && frame.compare?.op === '>',
  },
  {
    id: 'letter-match',
    title: 'Letters agree and both pointers advance',
    line: 10,
    text: 'A letter in the abbreviation stands for itself, so it must equal the word letter at i. When they agree, both pointers move one step forward.',
    matches: frame => frame.phase === 'match',
  },
  {
    id: 'letter-mismatch',
    title: 'A letter that differs or has no partner',
    line: 11,
    text: 'If the word is already used up, or the two letters differ, the abbreviation does not describe the word at this position. The check returns false.',
    matches: frame => frame.phase === 'done' && frame.activeLine === 11,
  },
  {
    id: 'final-check',
    title: 'Both pointers end together',
    line: 12,
    text: 'The walk ends when the abbreviation is used up. The answer is valid only if the word pointer is also at the end, so no letter was left uncovered.',
    matches: frame => frame.phase === 'done' && frame.activeLine === 12,
  },
]

// Our own sample inputs. Each one reaches the scene it is paired with.
const SAMPLE_INPUTS = {
  'start': { word: 'parser', abbr: 'p4r' },
  'check-digit': { word: 'parser', abbr: 'p4r' },
  'zero-skip': { word: 'abc', abbr: 'a0b' },
  'read-number': { word: 'parser', abbr: 'p4r' },
  'skip-inside': { word: 'parser', abbr: 'p4r' },
  'skip-past-end': { word: 'abc', abbr: 'a9' },
  'letter-match': { word: 'parser', abbr: 'p4r' },
  'letter-mismatch': { word: 'abc', abbr: 'abd' },
  'final-check': { word: 'parser', abbr: 'p4r' },
}

const sampleCache = {}
function sampleRunFor(sceneId) {
  if (!sampleCache[sceneId]) sampleCache[sceneId] = buildTrace(SAMPLE_INPUTS[sceneId])
  return sampleCache[sceneId]
}

// Returns the run and the frames to show: the learner's own run when it reaches the scene, otherwise a sample run.
function sourceFor(scene, run) {
  const sceneDef = SCENES.find(item => item.id === scene.id)
  if (!sceneDef) return { run: null, frames: [] }
  const own = run?.frames?.filter(frame => sceneDef.matches(frame, run.input)) ?? []
  if (own.length) return { run, frames: own, sample: false }
  const sample = sampleRunFor(scene.id)
  return { run: sample, frames: sample.frames.filter(frame => sceneDef.matches(frame, sample.input)), sample: true }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const sceneDef = SCENES.find(item => item.id === scene.id)
  if (!sceneDef) return []
  const { frames } = sourceFor(scene, run)
  return frames.map(frame => ({ title: sceneDef.title, narration: `${sceneDef.text} ${frame.why}`, frame }))
}

function Compare({ compare }) {
  if (!compare) return null
  return <p>
    {compare.left.label} is <output>{String(compare.left.value)}</output>, {compare.right.label} is <output>{String(compare.right.value)}</output>.
    {' '}{compare.verdict}
  </p>
}

export default function LearningScenes({ scene, run }) {
  const sceneDef = SCENES.find(item => item.id === scene.id)
  if (!sceneDef) return <p>{scene.title}</p>
  const { run: shown, frames, sample } = sourceFor(scene, run)
  if (!shown || !frames.length) return <p>{sceneDef.text}</p>

  return <div>
    <p>{sceneDef.text}</p>
    {sample && <p><em>This decision does not occur in the current input, so the picture uses a sample of our own.</em></p>}
    <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.why}</p>
      <AbbreviationMatchScene run={shown} step={frame} />
      <Compare compare={frame.compare} />
    </li>)}</ol>
  </div>
}
