import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Root and XOR', description: 'Root the tree and find the XOR of each subtree.' },
    { id: 'pair', label: 'Cut pairs', description: 'Try each pair of cut edges and score the three parts.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum score.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and edges of a tree (JSON)',
  url: 'https://leetcode.com/problems/minimum-score-after-removals-on-a-tree/',
  complexity: 'O(n^2) time over pairs of cut edges, after one O(n) pass for subtree XORs. The visualization caps the tree at 12 nodes.',
  question: "Remove two edges from a tree to split it into three parts, and minimise the spread of the XOR values of the parts.",
  approaches: [
    { name: "Subtree XOR over edge pairs", intuition: "Compute subtree XORs once, then try each pair of cut edges and derive the three component XORs.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Path', input: '{"nums":[1,2,3],"edges":[[0,1],[1,2]]}' },
    { label: 'Star', input: '{"nums":[4,4,4,4],"edges":[[0,1],[0,2],[0,3]]}' },
    { label: 'Three nodes, tied values', input: '{"nums":[6,6,6],"edges":[[1,0],[2,0]]}' },
    { label: 'Largest values, 12-node path', input: '{"nums":[1000,1,1000,1,1000,1,1000,1,1000,1,1000,1],"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11]]}' },
    { label: 'Long run: random 12-node tree', input: '{"nums":[136,893,713,620,919,807,212,948,745,978,348,872],"edges":[[1,0],[2,0],[3,0],[4,3],[5,1],[6,3],[7,4],[8,5],[9,2],[10,4],[11,7]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { nums, edges } = run.input
    const [u, v] = step.pair ?? [-1, -1]
    return <>
      <IndexedSequence label="Node values" length={nums.length} valueAt={i => `${nums[i]} (xor ${step.sub[i]})`} active={u}
        roleAt={i => (i === u || i === v ? 'cut' : '')} />
      <output aria-label="Edges">{`Edges: ${edges.map(([a, b]) => `${a}-${b}`).join(', ')}`}</output>
      <output aria-label="Current cut">{step.parts ? `Cutting above ${u} and ${v} gives xors ${step.parts.join(', ')}; score ${step.score}.` : `Total xor ${step.total}. Best so far: ${step.best ?? 'none'}.`}</output>
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function MinimumScoreTree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Two cut edges split the tree into three parts. If one cut lies above the other, the parts are a lower subtree, the middle part, and the rest.</p>
    <p>Subtree XORs make each part a single value, so each pair of cuts is scored in constant time.</p>
  </>} />
}
