import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Two parity patterns are possible.' },
    { id: 'shape', label: 'Shape', description: 'Count the wrong-parity elements for this pattern and find its spread.' },
    { id: 'done', label: 'Complete', description: 'Report the fewest operations, then the smallest spread.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array (JSON object with nums)',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-array-parity-alternating/',
  complexity: 'O(n^2) time in this teaching version (candidate low ends). The visualization caps input at 12 values.',
  question: "Find the fewest operations that make the parity of each array element alternate.",
  approaches: [
    { name: "Try each candidate low end", intuition: "Only two parity patterns are possible; try each low end and let every element take its smallest candidate.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[-2,-3,1,4]}' },
    { label: 'Example 2', input: '{"nums":[0,2,-2]}' },
    { label: 'Single', input: '{"nums":[7]}' },
    { label: 'Single value', input: '{"nums":[0]}' },
    { label: 'Equal negative values', input: '{"nums":[-1,-1,-1]}' },
    { label: 'Extreme value bounds', input: '{"nums":[1000000000,-1000000000,0,1000000000,-1000000000]}' },
    { label: 'Long run: 12 values', input: '{"nums":[463,-898,-266,-711,-267,232,545,426,-254,-351,943,-254]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={-1} />
    <output aria-label="Operations and spread">{`Shape: ${step.shape === null ? '-' : step.shape}, ops: ${step.ops ?? '-'}, spread: ${step.spread ?? '-'}, best: ${step.best ? `[${step.best.join(', ')}]` : '-'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ParityAlternating() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each operation changes one element by 1, which flips its parity. So each wrong element costs exactly one operation, and the right ones cost nothing.</p>
  </>} />
}
