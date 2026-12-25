import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the two trees.' },
    { id: 'first', label: 'Tree 1 diameter', description: 'Search for the first tree’s diameter.' },
    { id: 'second', label: 'Tree 2 diameter', description: 'Search for the second tree’s diameter.' },
    { id: 'radius', label: 'Radii', description: 'Half each diameter, rounded up.' },
    { id: 'join', label: 'Join', description: 'Connect the two centres with one edge.' },
    { id: 'done', label: 'Result', description: 'Report the smallest possible diameter.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with edges1 and edges2 (each a tree, up to 6 edges)',
  url: 'https://leetcode.com/problems/find-minimum-diameter-after-merging-two-trees/',
  complexity: 'O(n + m) time with two searches per tree. The visualization caps each tree at 6 edges.',
  question: "Find the minimum diameter of a tree formed by joining two trees with one new edge.",
  approaches: [
    { name: "Combine the two diameters", intuition: "The new diameter is the larger original diameter or the path through the new edge, which is half of each diameter plus one.", time: "O(n + m)", space: "O(n + m)" },
  ],
  examples: [
    { label: 'Example', input: '{"edges1":[[0,1]],"edges2":[[0,1],[1,2]]}' },
    { label: 'Single node', input: '{"edges1":[],"edges2":[[0,1]]}' },
    { label: 'Single nodes', input: '{"edges1":[],"edges2":[]}' },
    { label: 'Star with six edges', input: '{"edges1":[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6]],"edges2":[[0,1]]}' },
    { label: 'Equal shapes', input: '{"edges1":[[0,1],[1,2]],"edges2":[[0,1],[1,2]]}' },
    { label: 'Long run: two six-edge trees', input: '{"edges1":[[0,1],[1,2],[1,3],[0,4],[0,5],[1,6]],"edges2":[[0,1],[1,2],[2,3],[1,4],[2,5],[4,6]]}' },
  ],
}

const renderVisualStep = ({ step }) => (
    <table aria-label="Diameter search">
      <tbody>
        <tr><th scope="row">Step</th><td>{step.label}</td></tr>
        <tr><th scope="row">Value</th><td>{step.value ?? '-'}</td></tr>
      </tbody>
    </table>
  )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumMergedDiameter() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Joining two trees with one edge never produces a longer diameter than the larger original diameter, unless the two halves must cross through the new edge.</p>
    <p>The crossing path runs from the far side of the first tree, through its centre, across the new edge, and into the second tree, so it has length ceil(d1 / 2) plus ceil(d2 / 2) plus 1.</p>
  </>} />
}
