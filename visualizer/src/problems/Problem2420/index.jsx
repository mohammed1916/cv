import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin every run length at 1.' },
    { id: 'left', label: 'Left runs', description: 'Extend non-increasing runs from the left.' },
    { id: 'right', label: 'Right runs', description: 'Extend non-decreasing runs from the right.' },
    { id: 'check', label: 'Check indices', description: 'Test both neighbourhoods of each candidate index.' },
    { id: 'done', label: 'Complete', description: 'Report every good index.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with nums (2 to 12 integers from 1 to 10) and k (1 to half the length)',
  url: 'https://leetcode.com/problems/find-all-good-indices/',
  complexity: 'O(n) time and O(n) space. The visualization caps nums at 12 entries.',
  question: "Find the indices with at least k values before them that are non-increasing and k values after them that are non-decreasing.",
  approaches: [
    { name: "Prefix and suffix run lengths", intuition: "Compute how long each prefix is non-increasing and each suffix is non-decreasing, then test each index.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two valleys', input: '{"nums":[9,7,4,4,6,8,8,3,5],"k":2}' },
    { label: 'Short', input: '{"nums":[3,3,1,5],"k":1}' },
    { label: 'Smallest pair', input: '{"nums":[5,5],"k":1}' },
    { label: 'Equal values', input: '{"nums":[4,4,4,4,4],"k":2}' },
    { label: 'Largest values', input: '{"nums":[1,10,1,10,1,10,1,10,1,10,1,10],"k":5}' },
    { label: 'Long run: 12 items', input: '{"nums":[1,2,8,7,4,4,6,3,8,2,3,9],"k":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index}
      roleAt={index => step.good.includes(index) ? 'good' : ''} />
    <output aria-label="Run lengths">{`Non-increasing run ending here: ${step.dec.join(', ')}`}</output>
    <output aria-label="Good so far">{`Good so far: ${step.good.length ? step.good.join(', ') : 'none'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FindAllGoodIndices() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>An index is good when the k values before it form a non-increasing run and the k values after it form a non-decreasing run.</p>
    <p>Two linear passes record every run length, so each index is then a constant-time check.</p>
  </>} />
}
