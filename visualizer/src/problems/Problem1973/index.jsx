import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RootedTreeDiagram from '../../components/shared/RootedTreeDiagram'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1973',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Level-order JSON array with null for missing children (e.g. [6,2,4,1,1,null,3])',
  url: 'https://leetcode.com/problems/count-nodes-equal-to-sum-of-descendants/',
  complexity: 'O(n) time: each node is visited once in post-order. Space is the height of the tree.',
  question: "Count nodes whose value equals the sum of all values in their subtree below them.",
  approaches: [
    { name: "Post-order subtree sums", intuition: "Return each subtree sum from the children first, and compare it with the node's value.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Zero leaf', input: '[0]' },
    { label: 'Gap keeps position', input: '[3,null,3]' },
    { label: 'Mixed subtrees', input: '[6,2,4,1,1,null,3]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
      const roles = {}
      step.matches.forEach(id => { roles[id] = 'target' })
      if (step.focus !== null) roles[step.focus] = 'focus'
      return <>
        <RootedTreeDiagram root={step.tree} roles={roles} title="Tree (node ids inside the circles)" />
        <table aria-label="Node sums" style={{ borderCollapse: 'collapse', marginTop: 8 }}>
          <thead><tr><th>Node id</th><th>Subtree sum</th><th>Matches?</th></tr></thead>
          <tbody>{Object.keys(step.sums).map(id => <tr key={id} style={{ background: step.focus === Number(id) ? 'color-mix(in srgb, var(--primary) 18%, transparent)' : 'transparent' }}>
            <td>{id}</td><td>{step.sums[id]}</td><td>{step.matches.includes(Number(id)) ? 'yes' : ''}</td>
          </tr>)}</tbody>
        </table>
        <output aria-label="Matches">Matching nodes: {step.count}</output>
      </>
    }

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem1973Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
