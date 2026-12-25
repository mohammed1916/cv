import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'count', label: 'Count', description: 'Count the fixed letters.' },
    { id: 'pick', label: 'Pick', description: 'Choose the least used letter for the next question mark.' },
    { id: 'sort', label: 'Sort', description: 'Arrange the chosen letters in alphabetical order.' },
    { id: 'done', label: 'Complete', description: 'Report the filled string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Lowercase letters and ? (at most 3 question marks), as a JSON string',
  url: 'https://leetcode.com/problems/replace-question-marks-in-string-to-minimize-its-value/',
  complexity: 'O(q * 26) for q question marks. The visualization caps the question marks at 3.',
  question: "Replace the question marks in a string with letters so that the total cost is as small as possible.",
  approaches: [
    { name: "Greedy least-used letters", intuition: "Give each question mark the least-used letter so far, taking letters in alphabetical order on ties.", time: "O(n + 26 log 26)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: two gaps', input: '"ab?c?d"' },
    { label: 'Alternating question marks', input: '"x?y?z"' },
    { label: "Single letter", input: "\"a\"" },
    { label: "Equal question marks", input: "\"a??a\"" },
    { label: "Three question marks at the ends", input: "\"?abcdefghijklmnopq??\"" },
    { label: "Long run: 20 characters", input: "\"ynibmpczkfgrwbsfy?vs\"" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="String" length={run.input.length} valueAt={i => step.text[i]}
      roleAt={i => (run.input[i] === '?' ? 'question mark' : 'fixed')} />
    <output aria-label="Picks so far">{`Picks: ${step.picks.join(' ') || 'none yet'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimizeValueFill() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The value counts pairs of equal characters, so each new copy of a letter adds the number of copies already present.</p>
    <p>Choosing the least used letter each time keeps the total small, and the chosen letters can then be placed in sorted order without changing the value.</p>
  </>} />
}
