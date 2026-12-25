import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2024',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Answer key of T and F, and k (JSON)',
  url: 'https://leetcode.com/problems/maximize-the-confusion-of-an-exam/',
  complexity: 'O(n) time for each of the two letters, with a sliding window and O(1) extra space.',
  question: "Find the longest run of answers in an exam with at most k changes so that either all answers become true or all become false.",
  approaches: [
    { name: "Sliding window for each answer", intuition: "Slide a window and keep the largest window where the minority answer count is at most k.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Three of one', input: '{"answerKey":"TFTFT","k":1}' },
    { label: 'Two flips', input: '{"answerKey":"FFFTFT","k":2}' },
    { label: 'No flips', input: '{"answerKey":"TTFF","k":0}' }, { label: "Single answer", input: "{\"answerKey\":\"T\",\"k\":0}" }, { label: "Equal counts", input: "{\"answerKey\":\"TFTF\",\"k\":2}" }, { label: "Every answer flips", input: "{\"answerKey\":\"TTTFFFTTTF\",\"k\":10}" }, { label: "Long run: 40 answers", input: "{\"answerKey\":\"TTTFTTFTFFTFFFTFFFFFFTTTTTFTFTFFTTTTFFTF\",\"k\":13}" },
  ],
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const renderVisual = ({ step }) => {
    const { answerKey, k, letter, l, r, flips, best, bestWindow, bestLetter } = step.snapshot
    return <>
      <IndexedSequence label={`Answer key, window for ${letter}`} length={answerKey.length} valueAt={i => answerKey[i]} active={r >= 0 ? r : 0}
        roleAt={i => (i === l && l >= 0 ? 'l' : '') + (i === r && r >= 0 && i !== l ? 'r' : '')} />
      <p>Window from <strong>l = {l}</strong> to <strong>r = {r}</strong> needs <strong>{flips}</strong> flip(s); the budget is <strong>{k}</strong>.</p>
      <p>Best run so far: <strong>{best}</strong>{bestLetter ? ` of ${bestLetter}, positions ${bestWindow[0]} to ${bestWindow[1]}` : ''}.</p>
    </>
  }
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ step: run.frames.at(-1) }),
}

export default function MaximizeConfusion() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={() => <p>For a fixed answer letter, the window is valid while the number of other letters inside it stays within k. Growing r and shrinking l keeps the longest valid window in one pass.</p>}
    />
  )
}
