import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Order the values so the extremes are at the ends.' },
    { id: 'pair', label: 'Pair', description: 'Take the smallest and largest remaining values and record their average.' },
    { id: 'done', label: 'Complete', description: 'Count the distinct averages.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (JSON)',
  url: 'https://leetcode.com/problems/number-of-distinct-averages/',
  complexity: 'O(n log n) time for sorting and O(n) for the pairing. The visualization caps input at 30 values.',
  question: "Repeatedly remove the smallest and largest values, average each pair, and count the distinct averages.",
  approaches: [
    { name: "Sort and pair from both ends", intuition: "After sorting, the pairs are the outer ends moving inward, so collect their sums in a set.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: eight values', input: '{"nums":[9,2,7,7,0,1,3,3]}' },
    { label: 'Repeated', input: '{"nums":[1,100,1,100]}' },
    { label: 'Smallest pair', input: '{"nums":[0,0]}' },
    { label: 'Equal values', input: '{"nums":[7,7,7,7]}' },
    { label: 'Largest values', input: '{"nums":[100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0,100,0]}' },
    { label: 'Long run: 30 values', input: '{"nums":[4,90,60,26,65,4,30,10,21,40,53,32,42,14,86,25,86,17,16,84,8,33,84,5,94,45,84,23,9,86]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
  <IndexedSequence label="Sorted values" length={step.values.length} valueAt={i => step.values[i]} active={step.left}
    roleAt={i => (i === step.right ? 'right' : '')} />
  <output aria-label="Distinct averages">{`Distinct averages: ${step.seen.length ? step.seen.join(', ') : 'none yet'}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DistinctAverages() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Pairs are taken from the outside in, and two pairs with the same sum have the same average, so a set of sums is enough.</p>
  </>} />
}
