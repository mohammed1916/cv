import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'state', label: 'States', description: 'Count the ways from one state: stair, jump and whether a down move is allowed.' },
    { id: 'done', label: 'Complete', description: 'Report the ways to finish on stair k.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with k (JSON)',
  url: 'https://leetcode.com/problems/find-number-of-ways-to-reach-the-k-th-stair/',
  complexity: 'O(log k) distinct jump values with memoised states. The visualization caps k at 30.',
  question: "Count the ways to reach a target stair using up and down jumps with rules that limit consecutive down moves.",
  approaches: [
    { name: "Memoised search over states", intuition: "The state of stair, jump size and whether a down move is allowed fully determines the future, so memoisation avoids repeats.", time: "O(log k) distinct states", space: "O(log k)" },
  ],
  examples: [
    { label: 'k = 0', input: '{"k":0}' },
    { label: 'k = 1', input: '{"k":1}' },
    { label: "k = 2", input: "{\"k\":2}" },
    { label: "k = 3", input: "{\"k\":3}" },
    { label: "Long run: k = 30", input: "{\"k\":30}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Stairs 0 to k + 1" length={run.k + 2} valueAt={i => i}
      active={Math.min(step.stair, run.k + 1)} roleAt={i => (i === run.k ? 'target' : '')} />
    <output aria-label="State">{`Stair ${step.stair}, jump ${step.jump}, down ${step.canDown ? 'allowed' : 'not allowed'}, ways ${step.ways}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function KthStair() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A down move cannot follow another down move, and an up move by 2^jump only grows the stair, so a state above k + 1 can never return to k.</p>
    <p>The state (stair, jump, down allowed) fully determines the future, so memoising on it avoids recounting the same continuations.</p>
  </>} />
}
