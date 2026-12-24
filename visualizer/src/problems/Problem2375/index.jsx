import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty', description: 'Begin with an empty answer and stack.' },
    { id: 'push', label: 'Push', description: 'Push the next digit onto the stack.' },
    { id: 'flush', label: 'Flush', description: 'At an I or the end, pop the stack into the answer.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest number.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'A JSON string of I and D, for example "IIIDIDDD"',
  url: 'https://leetcode.com/problems/construct-smallest-number-from-di-string/',
  complexity: 'O(n) time and O(n) space. The visualization caps the pattern at 8 characters.',
  question: "Build the smallest permutation of digits that matches a pattern of increases and decreases.",
  approaches: [
    { name: "Stack for decreasing runs", intuition: "Push indices onto a stack while the pattern decreases, and pop them when it increases.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: six-step zigzag', input: '"DDIIDI"' },
    { label: 'All decreasing', input: '"DDD"' },
    { label: 'Single increase', input: '"I"' },
    { label: 'All increasing', input: '"IIII"' },
    { label: 'Longest pattern', input: '"DIDIDIDI"' },
    { label: 'Long run: 8 steps', input: '"DIDIIDII"' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Stack of digits" length={step.stack.length} valueAt={index => step.stack[index]} active={step.stack.length - 1} />
    <output aria-label="Answer so far">{`Answer so far: ${step.result || '(empty)'}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function SmallestFromDI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>An I means the next digit must be larger, so every digit waiting on the stack can be released now in reverse order.</p>
    <p>A D means the next digit must be smaller, so the current digit waits on the stack and is released later, reversed.</p>
  </>} />
}
