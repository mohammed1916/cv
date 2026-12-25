import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { bfsTutorial } from './tutorial'
import {bfsVisuals} from './visuals'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1971',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with n, edges, source and destination (e.g. {"n":6,"edges":[[0,1],[0,2],[3,5],[5,4],[4,3]],"source":0,"destination":5})',
  url: 'https://leetcode.com/problems/find-if-path-exists-in-graph/',
  complexity: 'O(V + E) time and O(V) space for the queue and visited marks.',
  question: "Decide whether a path exists between two vertices of an undirected graph.",
  approaches: [
    { name: "Breadth-first search", intuition: "Search outward from the source; the path exists exactly when the destination is reached.", time: "O(V + E)", space: "O(V + E)" },
    { name: "Union-find", intuition: "Union each edge and check whether the two endpoints share a root.", time: "O(E \u03b1(V))", space: "O(V)" },
  ],
  examples: [
    { label: 'Triangle', input: '{"n":3,"edges":[[0,1],[1,2],[2,0]],"source":0,"destination":2}' },
    { label: 'Two components', input: '{"n":6,"edges":[[0,1],[0,2],[3,5],[5,4],[4,3]],"source":0,"destination":5}' },
  ],
}

// Shows every legacy visual for the step, so the guided trace stage has the same picture as the old walkthrough.
const renderVisualStep = ({ run, step }) => <>{bfsVisuals.map(item => <section key={item.id} aria-label={item.title}>
  <h4>{item.title}</h4>{item.render({ run, step, focused: false, focusKeys: [] })}
</section>)}</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1971Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    tutorial={bfsTutorial}
    visuals={bfsVisuals}
    renderVisual={renderVisualStep}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
