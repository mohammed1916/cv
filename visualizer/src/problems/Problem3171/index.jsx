import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No subarray has been compared yet.' },
    { id: 'extend', label: 'Extend ORs', description: 'Combine the new value with every OR ending at the previous index.' },
    { id: 'best', label: 'Closer to k', description: 'This OR value is the closest to k so far.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest distance.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (1 to 20 values, 1 to 255) and k (1 to 255), e.g. {"nums":[1,2,4,5],"k":3}',
  url: 'https://leetcode.com/problems/find-subarray-with-bitwise-or-closest-to-k/',
  complexity: 'O(n * log V) time and O(log V) space, since each end index keeps at most log V distinct ORs. The visualization caps the input at 20 values.',
  question: "Find the subarray whose bitwise OR is closest to k.",
  approaches: [
    { name: "Distinct ORs per right end", intuition: "Each right end keeps at most a few distinct OR values as its left end moves, so those are tracked instead of every subarray.", time: "O(n * log V)", space: "O(log V)" },
  ],
  examples: [
    { label: 'Three values, k ten', input: '{"nums":[9,6,12],"k":10}' },
    { label: 'Four values, k 24', input: '{"nums":[16,8,16,40],"k":24}' },
    { label: "Single value", input: "{\"nums\": [7], \"k\": 7}" },
    { label: "Largest values", input: "{\"nums\": [255, 255, 255], \"k\": 255}" },
    { label: "Long run: 20 values", input: "{\"nums\": [12, 200, 45, 7, 128, 99, 64, 3, 255, 18, 77, 140, 33, 91, 6, 250, 119, 58, 201, 22], \"k\": 200}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index} />
    <output aria-label="Distinct ORs ending here">{`ORs ending at ${step.index < 0 ? '-' : step.index}: ${step.ors.join(', ') || '(none)'}`}</output>
    <output aria-label="Best distance">{`Best distance to ${run.input.k}: ${step.best ?? 'none yet'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ClosestSubarrayOr() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>As the subarray's left end moves left, its OR can only gain bits, and there are at most about 8 distinct values for 8-bit numbers.</p>
    <p>Tracking those distinct values for each right end covers every subarray without listing them all.</p>
  </>} />
}
