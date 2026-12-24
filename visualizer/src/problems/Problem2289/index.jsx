import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty stack of indices.' },
    { id: 'pop', label: 'Pop', description: 'Pop an earlier index whose value is at most the current value.' },
    { id: 'record', label: 'Record steps', description: 'Set the step count for the current index.' },
    { id: 'done', label: 'Complete', description: 'Report the largest step count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums: 1 to 30 integers from 1 to 100, e.g. {"nums":[5,3,4,4,7]}',
  url: 'https://leetcode.com/problems/steps-to-make-array-non-decreasing/',
  complexity: 'O(n) time and O(n) space with a monotonic stack. The visualization caps the input at 30 values.',
  question: "Each round removes every element that is smaller than the element before it; count how many rounds it takes until nothing is removed.",
  approaches: [
    { name: "Monotonic stack with round counts", intuition: "Keep a stack of elements that survive, and track how many rounds each element is removed after a larger value to its left.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: six values', input: '{"nums":[9,12,2,15,2,8]}' },
    { label: 'Own: three values', input: '{"nums":[20,1,6]}' },
    { label: 'Single value', input: '{"nums":[9]}' },
    { label: 'Equal values', input: '{"nums":[4,4,4,4]}' },
    { label: 'Thirty values, extremes', input: '{"nums":[100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1]}' },
    { label: 'Long run: 30 values', input: '{"nums":[12,14,55,12,92,10,3,43,54,12,96,49,70,7,35,90,77,54,39,87,81,40,62,73,47,34,27,21,100,74]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { nums } = run.input
    const roleOf = index => (step.steps[index] > 0 ? `removed at step ${step.steps[index]}` : '')
    return <>
      <IndexedSequence label="Array values" length={nums.length} valueAt={i => nums[i]} active={step.index} roleAt={roleOf} />
      <output aria-label="Stack of indices">{`Stack (indices): ${step.stack.join(', ') || '(empty)'}`}</output>
      <output aria-label="Answer so far">{`Largest step count so far: ${step.answer}`}</output>
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function StepsToMakeNonDecreasing() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>An element is removed in the round after its nearest surviving larger-or-equal predecessor, so its step count is one more than the best of the elements it pops.</p>
    <p>A monotonic stack keeps the candidates for that predecessor, so each index is pushed and popped once.</p>
  </>} />
}
