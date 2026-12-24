import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import SegtreeView from '../../components/shared/SegtreeView'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty', description: 'No run ends anywhere yet.' },
    { id: 'element', label: 'Value', description: 'Query the window below x, then store the new run length at x.' },
    { id: 'done', label: 'Complete', description: 'Report the longest run.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [...] (1 to 32), "k": 1-5}',
  url: 'https://leetcode.com/problems/longest-increasing-subsequence-ii/',
  complexity: 'O(n log M) time with a segment tree over the values, O(M) space. The visualization caps values at 32.',
  question: "Find the longest increasing subsequence where each step increases by at most k.",
  approaches: [
    { name: "Segment tree over values", intuition: "Store the best length ending at each value in a segment tree and query the range of values within k below.", time: "O(n log M)", space: "O(M)" },
  ],
  examples: [
    { label: 'Nine values, k 3', input: '{"nums":[7,2,9,4,4,11,6,1,10],"k":3}' },
    { label: 'Gap of 2', input: '{"nums":[1,3],"k":2}' },
    { label: 'Single value', input: '{"nums":[7],"k":1}' },
    { label: 'Equal values', input: '{"nums":[5,5,5,5],"k":1}' },
    { label: 'Largest values, k five', input: '{"nums":[32,1,32,1,32,1,32,1,32,1,32,1],"k":5}' },
    { label: 'Long run: 12 values', input: '{"nums":[20,8,18,22,13,3,23,31,17,18,6,2],"k":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums (input array): i is the current value" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index ?? -1} />
    <SegtreeView {...step.seg} />
    <output aria-label="Best length">{`Best so far: ${step.best}`}</output>
    <p>{step.message}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LongestIncreasingSubsequenceII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The run ending at x can extend any earlier run that ended at a value between x minus k and x minus one.</p>
    <p>A segment tree over values answers that range maximum and absorbs each new run length.</p>
  </>} />
}
