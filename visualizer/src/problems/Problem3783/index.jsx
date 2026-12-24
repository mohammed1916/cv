import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty reversed number.' },
    { id: 'digit', label: 'Digit', description: 'Move the last digit of n onto the end of the reversed number.' },
    { id: 'done', label: 'Complete', description: 'Take the absolute difference.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with n from 1 to 100000, for example {"n":25}',
  url: 'https://leetcode.com/problems/mirror-distance-of-an-integer/',
  complexity: 'O(d) time for d digits.',
  question: "Compute the absolute difference between a number and its digit-reversed value.",
  approaches: [
    { name: "Reverse by division", intuition: "Build the reversed number with repeated division and modulus by ten, then take the difference.", time: "O(d)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":25}' },
    { label: 'Example 2', input: '{"n":10}' },
    { label: "Smallest n", input: "{\"n\":1}" },
    { label: "Two", input: "{\"n\":2}" },
    { label: "Largest n", input: "{\"n\":100000}" },
    { label: "Long run: LCG n", input: "{\"n\":80605}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Digits of n" length={run.digits.length} valueAt={index => run.digits[index]} active={step.position ?? -1} />
    <output aria-label="Reversed">{`Reversed so far: ${step.reversed}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MirrorDistance() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Reversing a number takes its digits from the last one up. Dividing by ten drops the last digit, and multiplying the reversed value by ten makes room for it.</p>
    <p>The mirror distance is the absolute difference between n and its reverse.</p>
  </>} />
}
