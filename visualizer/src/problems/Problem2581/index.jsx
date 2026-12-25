import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'base', label: 'Root at 0', description: 'Count the correct guesses when rooted at vertex 0.' },
    { id: 'reroot', label: 'Move root', description: 'Shift the root across one edge and update only that edge.' },
    { id: 'done', label: 'Count roots', description: 'Count roots with at least k correct guesses.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Tree and guesses as JSON: edges, guesses, k',
  url: 'https://leetcode.com/problems/count-number-of-possible-root-nodes/',
  complexity: 'O(n) time and O(n) space for one walk and one rerooting pass. The visualization caps the tree at 10 vertices.',
  question: "Count the nodes that could be the root given guesses about parent and child edges and a required number of correct guesses.",
  approaches: [
    { name: "Reroot from one root", intuition: "Count correct guesses from a fixed root, then move the root along edges and update the count.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six vertices, k two', input: '{"edges":[[0,1],[0,2],[2,3],[2,4],[4,5]],"guesses":[[3,2],[5,4],[1,0]],"k":2}' },
    { label: 'Path', input: '{"edges":[[0,1],[1,2],[2,3],[3,4]],"guesses":[[1,0],[3,4],[2,1],[3,2]],"k":1}' },
    { label: 'Single edge', input: '{"edges":[[0,1]],"guesses":[[1,0]],"k":0}' },
    { label: 'Star tree', input: '{"edges":[[0,1],[0,2],[0,3]],"guesses":[[0,1],[2,0]],"k":1}' },
    { label: 'Largest tree, all guesses correct', input: '{"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]],"guesses":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8]],"k":8}' },
    { label: 'Long run: ten nodes, eight guesses', input: '{"edges":[[0,1],[1,2],[1,3],[2,4],[1,5],[5,6],[3,7],[6,8],[1,9]],"guesses":[[6,0],[8,1],[4,3],[4,2],[9,7],[8,0],[3,9],[0,8]],"k":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const tags = {}
    step.correct.forEach((count, id) => { tags[id] = `${count}/${step.k}` })
    return <>
      <GraphTraversalView title="Tree (tag: correct guesses / k)" n={run.input.edges.length + 1} edges={run.input.edges}
        current={step.node} tags={tags} />
      <table aria-label="Correct guesses per root">
        <thead><tr><th>Root</th><th>Correct</th><th>Counts</th></tr></thead>
        <tbody>{step.correct.map((count, id) => (
          <tr key={id} className={id === step.node ? 'is-current' : ''}><td>{id}</td><td>{count}</td><td>{count >= step.k ? 'yes' : 'no'}</td></tr>
        ))}</tbody>
      </table>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountPossibleRoots() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Rooting at 0 gives a starting count. Moving the root from a parent p to its child v flips only the edge between them: the guess p to v stops being correct and v to p becomes correct.</p>
    <p>Every vertex is therefore scored in constant time from its parent, so all roots are checked in one pass.</p>
  </>} />
}
