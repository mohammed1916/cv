import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Look at each string in turn.' },
    { id: 'shared', label: 'Shared', description: 'This substring also appears in another string, so it is rejected.' },
    { id: 'uncommon', label: 'Uncommon', description: 'This substring appears in no other string.' },
    { id: 'done', label: 'Complete', description: 'Report one answer per string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Strings (JSON object with arr)',
  url: 'https://leetcode.com/problems/shortest-uncommon-substring-in-an-array/',
  complexity: 'O(n * L^3) for small inputs, where n is the array size and L the string length. The visualization caps arr at 8 strings of 6 letters.',
  question: "For each string, find the shortest substring that appears in no other string, breaking ties lexicographically.",
  approaches: [
    { name: "Length-first substring check", intuition: "Try substring lengths in order, and for each length check whether the substring appears in any other string.", time: "O(n\u00b7L^3)", space: "O(n\u00b7L^2)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"arr":["cab","ad","bad","c"]}' },
    { label: 'Single word', input: '{"arr":["a"]}' },
    { label: 'Equal words', input: '{"arr":["ab","ab","ab"]}' },
    { label: 'Longest words', input: '{"arr":["abcdef","fedcba","aaaaaa"]}' },
    { label: 'Long run: 8 words', input: '{"arr":["b","cdabcd","dabcd","abcd","bcd","cd","d","abcdab"]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Strings" length={run.input.arr.length} valueAt={i => run.input.arr[i]} active={step.index}
      roleAt={i => (i < step.answers.length ? 'answered' : '')} />
    <output aria-label="Current substring">{`Testing: ${step.sub || '(none)'}, answers so far: ${JSON.stringify(step.answers)}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ShortestUncommonSubstring() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Substrings are tried shortest first and alphabetically within a length, so the first one that appears nowhere else is the answer.</p>
  </>} />
}
