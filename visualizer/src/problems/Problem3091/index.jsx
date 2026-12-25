import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The fallback plan raises 1 to k.' },
    { id: 'candidate', label: 'Candidate', description: 'Raise one element to x, then copy it.' },
    { id: 'improve', label: 'Improve', description: 'This plan uses fewer operations.' },
    { id: 'done', label: 'Result', description: 'The fewest operations found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integer k from 1 to 200',
  url: 'https://leetcode.com/problems/apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/',
  complexity: 'O(k) time in this trace, trying every value x for the single repeated element.',
  question: "Apply duplicate operations so the array sum reaches at least k, and find the fewest operations needed.",
  approaches: [
    { name: "Try every raised value", intuition: "Raise one element to x and copy it until the sum reaches k, then keep the cheapest x over all candidates.", time: "O(k)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '7' },
    { label: 'Example 2', input: '2' },
    { label: 'Example 3', input: '20' },
    { label: "Single", input: "1" },
    { label: "Power of two", input: "64" },
    { label: "Largest allowed", input: "200" },
    { label: "Long run: 173", input: "173" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <output aria-label="Candidate plan">{step.x === null ? `target k = ${run.input}` : `x = ${step.x}, copies = ${step.copies}, operations = ${step.ops}`}</output>
    <output aria-label="Best so far">{`best so far: ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SumAtLeastK() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every element except the first copy is made by a duplicate. The best plan raises one value to x and copies it until the sum reaches k.</p>
    <p>Trying each x gives the answer, because copies of one value give the smallest total cost for a given sum.</p>
  </>} />
}
