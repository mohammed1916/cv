import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'count', label: 'Count', description: 'Count how many times each value occurs in the window.' },
    { id: 'rank', label: 'Rank', description: 'Order the values by frequency, then by larger value.' },
    { id: 'sum', label: 'Sum', description: 'Add value times count for the top x values.' },
    { id: 'done', label: 'Complete', description: 'Report the x-sum of every window.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (1 to 40 values from 1 to 50), k and x, for example {"nums":[1,1,2,2,3,4,2,3],"k":6,"x":2}',
  url: 'https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/',
  complexity: 'O((n - k + 1) * k log k) time for the sorting per window. The visualization caps nums at 40 values.',
  question: "For each window of k values, compute the sum of the top x most frequent values, and report the results.",
  approaches: [
    { name: "Sort each window", intuition: "Sort each window by frequency and value, keep the top entries, and sum them.", time: "O((n - k + 1) * k log k)", space: "O(k)" },
  ],
  examples: [
    { label: 'Six entries, k three', input: '{"nums":[4,9,4,2,7,9],"k":3,"x":2}' },
    { label: 'Extreme pair', input: '{"nums":[50,1],"k":2,"x":1}' },
    { label: 'Single entry', input: '{"nums":[5],"k":1,"x":1}' },
    { label: 'Equal values', input: '{"nums":[7,7,7,7],"k":4,"x":2}' },
    { label: 'Largest allowed size, equal values', input: '{"nums":[50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50],"k":40,"x":40}' },
    { label: 'Long run: 40 entries', input: '{"nums":[34,9,50,5,40,33,10,46,10,4,43,39,26,44,9,22,45,50,44,19,1,9,5,35,3,27,41,17,2,4,20,27,38,31,34,1,23,28,27,15],"k":20,"x":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.right}
      roleAt={index => (step.right >= 0 && step.left <= index && index <= step.right ? 'window' : '')} />
    <output aria-label="Ranking">{step.ranked.length ? `Kept: ${step.chosen.map(item => `${item.value}×${item.count}`).join(', ')}. Window x-sum: ${step.total ?? '…'}` : `X-sums so far: [${step.answers.join(', ')}]`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FindXSumI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Each window is processed on its own: count the values, rank them by frequency with larger values winning ties, and keep the first x.</p>
    <p>A value contributes its value times its total occurrences in the window, so a kept value adds all its copies.</p>
  </>} />
}
