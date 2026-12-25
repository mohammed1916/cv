import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Count from zero.' },
    { id: 'trial', label: 'Trial', description: 'Start at a zero and pick a direction.' },
    { id: 'move', label: 'Move', description: 'Step across a zero cell.' },
    { id: 'bounce', label: 'Bounce', description: 'Hit a nonzero cell, lower it, and reverse.' },
    { id: 'valid', label: 'Valid', description: 'Every cell ended at zero.' },
    { id: 'invalid', label: 'Invalid', description: 'Some cell is still nonzero.' },
    { id: 'done', label: 'Complete', description: 'Report the number of valid choices.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (values 0 to 5)',
  url: 'https://leetcode.com/problems/make-array-elements-equal-to-zero/',
  complexity: 'O(n * (n + sum)) time for the trials. The visualization caps the array at 10 values.',
  question: "Count the starting choices in an array that become all zeros when zeros are removed by the stated moves.",
  approaches: [
    { name: "Simulate each start", intuition: "For each start and direction, simulate the moves and check whether every value becomes zero.", time: "O(n * (n + sum))", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,0,2,0,3]}' },
    { label: 'Example 2', input: '{"nums":[0]}' },
    { label: 'All zeros', input: '{"nums":[0,0,0]}' },
    { label: 'Single value', input: '{"nums":[5]}' },
    { label: 'Equal values, longest list', input: '{"nums":[5,5,5,5,5,5,5,5,5,5]}' },
    { label: 'Long run: 10 values', input: '{"nums":[2,4,1,5,0,0,4,0,5,0]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label={`Array during trial (start ${step.start}, direction ${step.dir > 0 ? 'right' : step.dir < 0 ? 'left' : '-'})`}
      length={step.arr.length} valueAt={i => step.arr[i]} active={step.pos} roleAt={i => (i === step.start ? 'start' : '')} />
    <output aria-label="Valid count">{`Valid choices so far: ${step.count}`}</output>
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MakeArrayZero() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A trial starts at a zero and bounces between nonzero cells, lowering each one it hits. The choice is valid when every cell has been lowered to zero.</p>
  </>} />
}
