import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Setup', description: 'Root the tree at node 0 and start with a single-node path.' },
    { id: 'node', label: 'Lower end', description: 'Each node can be the lower end of a downward path.' },
    { id: 'walk', label: 'Walk up', description: 'Climb through ancestors while the value counts stay legal.' },
    { id: 'stop', label: 'Stop', description: 'A second repeat ends the climb; higher ancestors cannot help.' },
    { id: 'keep', label: 'Keep best', description: 'Keep the longer path, or the shorter one on a tie.' },
    { id: 'done', label: 'Result', description: 'Report the best length and node count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with edges ([u, v, length] triples) and nums',
  url: 'https://leetcode.com/problems/longest-special-path-ii/',
  complexity: 'O(n * depth) time in this walk-up model; the visualization caps n at 10.',
  question: "Find the longest path in a tree from a node that never repeats a value, with at most one branch allowed.",
  approaches: [
    { name: "Walk up from each node", intuition: "Walk up from each node to the root and keep the best special path.", time: "O(n * depth)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"edges":[[0,1,2],[1,2,3],[1,3,4]],"nums":[1,2,1,3]}' },
    { label: 'Path', input: '{"edges":[[0,1,4]],"nums":[7,7]}' },
    { label: 'Two nodes', input: '{"edges":[[0,1,1]],"nums":[0,4]}' },
    { label: 'Equal values on a star', input: '{"edges":[[0,1,3],[0,2,3],[0,3,3]],"nums":[2,2,2,2]}' },
    { label: 'Largest weights and values', input: '{"edges":[[0,1,9],[1,2,9],[2,3,9],[3,4,9],[4,5,9],[5,6,9],[6,7,9],[7,8,9],[8,9,9]],"nums":[4,0,4,0,4,0,4,0,4,0]}' },
    { label: 'All zero values', input: '{"edges":[[0,1,1],[1,2,1]],"nums":[0,0,0]}' },
    { label: 'Long run: 10 nodes', input: '{"edges":[[0,1,4],[1,2,8],[1,3,4],[0,4,5],[0,5,5],[3,6,8],[6,7,2],[7,8,2],[7,9,3]],"nums":[3,3,3,2,2,1,2,0,2,3]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums by node" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.at}
      roleAt={i => (step.path.includes(i) ? 'on path' : '')} />
    <output aria-label="Path state">{`walking ${step.path.length ? step.path.join(' up to ') : 'nothing yet'}; ${step.repeat ? 'one repeat used' : 'no repeat yet'}; best [${step.bestLen}, ${step.bestNodes}]`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LongestSpecialPathII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A special path runs from an ancestor down to a descendant. Starting at each lower end and walking up gives every candidate path exactly once.</p>
    <p>Once a second repeat appears, every higher ancestor produces an illegal path too, so the walk can stop there.</p>
    <p>Distance from the root turns any ancestor-to-descendant length into one subtraction.</p>
  </>} />
}
