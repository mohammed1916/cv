import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { code, python, parseInput, buildTrace } from './algorithm'

const definition = {
  phases: [
    { id: 'setup', label: 'Setup', description: 'Prepare an empty first-index map.' },
    { id: 'index', label: 'First index', description: 'Keep the first index of each element value.' },
    { id: 'limit', label: 'Limit', description: 'Find the largest group size.' },
    { id: 'sieve', label: 'Sieve', description: 'Give every multiple of each value its smallest index.' },
    { id: 'done', label: 'Result', description: 'Read the answer for each group.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Assignment JSON with groups and elements',
  url: 'https://leetcode.com/problems/assign-elements-to-groups-with-constraints/',
  complexity: 'O(n + m + M log M) time for n groups, m elements and largest group size M. The visualization caps lists at 8 values and values at 50.',
  question: "Assign each element to a group whose size it divides, under per-group constraints.",
  approaches: [
    { name: "Group scan", intuition: "Scan the groups and elements, checking divisibility with the group sizes.", time: "O(n + m + M log M)", space: "O(M)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"groups":[6,9,4],"elements":[3,2,7]}' },
    { label: 'Example 2', input: '{"groups":[12,5,8,1],"elements":[5,4,2,4]}' },
    { label: 'Example 3', input: '{"groups":[9,15],"elements":[7,3,6]}' },
    { label: 'Single values', input: '{"groups":[7],"elements":[7]}' },
    { label: 'Equal values tie', input: '{"groups":[6,6],"elements":[3,3]}' },
    { label: 'Extremes', input: '{"groups":[50,50,50,50,50,50,50,50],"elements":[50,1,50,1,50,1,50,1]}' },
    { label: 'Long run: 8 values', input: '{"groups":[15,14,21,47,49,14,25,44],"elements":[3,22,46,45,34,14,40,22]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Groups" length={step.groups.length} valueAt={index => step.groups[index]} active={-1} />
    <IndexedSequence label="Best element index for each size" length={step.limit + 1}
      valueAt={index => (step.best[index] === null ? '–' : step.best[index])}
      active={step.multiple} roleAt={index => (step.best[index] !== null ? 'filled' : '')} />
    <p>{step.assigned ? `Assigned: ${JSON.stringify(step.assigned)}` : `Elements: ${run.input.elements.join(', ')}`}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function AssignElementsToGroups() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>An element can go to a group when its size is divisible by the element, so the smallest index for a size is the smallest index among its divisors.</p>
  </>} />
}
