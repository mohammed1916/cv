import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Copy the array and count zero operations.' },
    { id: 'check', label: 'Check', description: 'Look for an adjacent decrease.' },
    { id: 'pick', label: 'Pick pair', description: 'Track the adjacent pair with the smallest sum.' },
    { id: 'scan', label: 'Scan', description: 'Compare the next adjacent pair.' },
    { id: 'merge', label: 'Merge', description: 'Replace the chosen pair with its sum.' },
    { id: 'done', label: 'Result', description: 'Report the number of merges.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of integers (1 to 12 entries)',
  url: 'https://leetcode.com/problems/minimum-pair-removal-to-sort-array-ii/',
  complexity: 'O(n^2) time with this direct simulation and O(n) extra space. The official limit is larger, so the visualization caps the input at 12 values.',
  question: "Find the fewest pair removals that make an array non-decreasing, with a larger input size.",
  approaches: [
    { name: "Simulate removals", intuition: "Repeatedly remove the adjacent pair with the smallest sum until the array is sorted.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Descending start', input: '[6,1,4,2]' },
    { label: 'Already sorted', input: '[1,2,2]' },
    { label: 'Zero at the end', input: '[8,2,7,0]' },
    { label: 'Single value', input: '[2]' },
    { label: 'Equal negatives', input: '[-3,-3,-3]' },
    { label: 'Largest values', input: '[1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000]' },
    { label: 'All zeros', input: '[0,0,0]' },
    { label: 'Long run: 12 values', input: '[741,-986,329,451,143,-589,396,-180,838,-952,703,-608]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="array" length={step.arr.length} valueAt={i => step.arr[i]} active={step.at >= 0 ? step.at : -1}
      roleAt={i => (step.pair && step.pair[0] === i ? 'l' : step.pair && step.pair[1] === i ? 'r' : '')} />
    <output aria-label="Operations">{`operations = ${step.operations}${step.phase === 'done' ? ', sorted' : ''}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumPairRemovalToSortArrayII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each merge replaces an adjacent pair with its sum. Choosing the smallest sum, leftmost on ties, is the rule the problem asks for, so the simulation follows it exactly.</p>
    <p>The loop stops as soon as no adjacent pair decreases, which is the non-decreasing condition.</p>
  </>} />
}
