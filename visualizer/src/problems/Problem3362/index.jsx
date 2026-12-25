import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Nothing is used yet.' },
    { id: 'expire', label: 'Expire', description: 'Stop counting queries that ended before this index.' },
    { id: 'push', label: 'Push', description: 'Add the queries that start here to the heap.' },
    { id: 'pick', label: 'Pick', description: 'Use the query with the farthest right end to cover this index.' },
    { id: 'fail', label: 'Impossible', description: 'Not enough queries reach this index.' },
    { id: 'done', label: 'Complete', description: 'Report how many queries can be removed.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and queries ([l, r] pairs, JSON)',
  url: 'https://leetcode.com/problems/zero-array-transformation-iii/',
  complexity: 'O((n + q) log q) time with a heap. The visualization caps n at 6 and q at 7.',
  question: "Find the largest number of queries that can be removed while the array still becomes all zeros.",
  approaches: [
    { name: "Greedy with a heap", intuition: "Process indices in order and pick the query with the furthest end among those that start before the index.", time: "O((n + q) log q)", space: "O(q)" },
  ],
  examples: [
    { label: 'Four values, three ranges', input: '{"nums":[3,0,4,1],"queries":[[0,1],[2,3],[1,3]]}' },
    { label: 'Six values, whole range', input: '{"nums":[2,2,0,4,1,3],"queries":[[0,5]]}' },
    { label: 'Single element', input: '{"nums":[0],"queries":[[0,0]]}' },
    { label: 'Equal values, equal ranges', input: '{"nums":[2,2,2],"queries":[[0,2],[0,2],[0,2]]}' },
    { label: 'Largest values, seven queries', input: '{"nums":[4,4,4,4,4,4],"queries":[[0,5],[0,5],[0,5],[0,5],[0,5],[0,5],[0,5]]}' },
    { label: 'Long run: 6 items and 7 queries', input: '{"nums":[2,3,0,3,0,1],"queries":[[0,5],[0,0],[1,1],[1,1],[1,1],[0,5],[0,5]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Required coverage (nums)" length={run.input.nums.length} valueAt={i => run.input.nums[i]}
      active={step.at} roleAt={i => (i === step.at ? `covered ${step.cover}` : '')} />
    <output aria-label="Heap and used">{`Heap (largest right end on top): [${step.heap.join(', ')}]  used: ${step.used}`}</output>
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ZeroArrayTransformation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each query can lower any subset of its range by one, so a set of queries works when every index is covered at least nums[i] times. The goal is to use as few queries as possible.</p>
    <p>Sweeping left to right, a query that reaches far to the right is the most useful one to pick, so the heap hands out the largest right ends first. Unused queries are the ones removed.</p>
  </>} />
}
