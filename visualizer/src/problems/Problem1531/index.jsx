import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the first character with no current run.' },
    { id: 'visit', label: 'Decide', description: 'Consider deleting or keeping this character.' },
    { id: 'reuse', label: 'Memo hit', description: 'Reuse the answer for this character, run and deletion budget.' },
    { id: 'store', label: 'Store', description: 'Save the shorter of the two choices.' },
    { id: 'done', label: 'Complete', description: 'Report the shortest compressed length.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (1 to 12 lowercase letters) and k',
  url: 'https://leetcode.com/problems/string-compression-ii/',
  complexity: 'O(n^2 * k) states with memoization, each with two choices. The visualization caps s at 12 characters.',
  question: "Find the shortest string that remains after deleting at most k characters and compressing runs.",
  approaches: [
    { name: "DP over position, run and deletions", intuition: "At each character choose to delete it or keep it, memoising by position, last letter, run length and deletions left.", time: "O(n^2 * k) states", space: "O(n^2 * k)" },
  ],
  examples: [
    { label: 'Pairs of letters, two deletions', input: '{"s":"aabbccdd","k":2}' },
    { label: 'Runs with four deletions', input: '{"s":"mmmnnnnoo","k":4}' },
    { label: 'Single letter, k 0', input: '{"s":"a","k":0}' },
    { label: 'Equal letters, one removal', input: '{"s":"aabb","k":1}' },
    { label: 'Largest: 12 letters, k 12', input: '{"s":"abcdefghijkl","k":12}' },
    { label: 'Long run: 12 letters', input: '{"s":"bcbbcaaccbca","k":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { s } = run.input
    return <>
      <IndexedSequence label="Characters" length={s.length} valueAt={i => s[i]} active={step.i < s.length ? step.i : -1}
        roleAt={i => (step.i < s.length && i < step.i ? 'decided' : '')} />
      <dl aria-label="State">
        <dt>Current run</dt><dd>{step.letter ? `${step.letter} x${step.run}` : 'none'}</dd>
        <dt>Deletions left</dt><dd>{step.left ?? '-'}</dd>
        <dt>States computed</dt><dd>{step.states}</dd>
      </dl>
      <output aria-label="Current step">{step.message}</output>
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function StringCompressionII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each character is either deleted, using one of the budget, or kept. Keeping it either extends the current run or starts a new one.</p>
    <p>The cost of the rest depends only on the position, the current run letter and length, and the deletions left, so each such state is computed once.</p>
  </>} />
}
