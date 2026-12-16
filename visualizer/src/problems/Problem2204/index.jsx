import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import CycleView from './CycleView'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2204',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with n and edges, e.g. {"n":6,"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]}',
  url: 'https://leetcode.com/problems/distance-to-a-cycle-in-undirected-graph/',
  complexity: 'O(n + m) time with leaf peeling and one multi-source BFS. The visualization caps the graph at 9 nodes.',
  question: "For each node in a connected graph with exactly one cycle, find the distance to the nearest cycle node.",
  approaches: [
    { name: "Peel leaves, then breadth-first search", intuition: "Remove leaves repeatedly to find the cycle, then run a breadth-first search from the cycle outward.", time: "O(V + E)", space: "O(V + E)" },
  ],
  examples: [
    { label: 'Ring of six', input: '{"n":6,"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]}' },
    { label: 'Triangle with long branch', input: '{"n":7,"edges":[[0,1],[1,2],[2,0],[2,3],[3,4],[4,5],[5,6]]}' },
    { label: 'Square with three leaves', input: '{"n":7,"edges":[[0,1],[1,2],[2,3],[3,0],[0,4],[0,5],[0,6]]}' },
    { label: 'Minimum triangle', input: '{"n":3,"edges":[[0,1],[1,2],[2,0]]}' },
    { label: 'Two tails', input: '{"n":6,"edges":[[0,1],[1,2],[2,0],[0,3],[3,4],[2,5]]}' },
    { label: 'Forked tail', input: '{"n":6,"edges":[[0,1],[1,2],[2,0],[2,3],[3,4],[3,5]]}' },
  ],
}

export default function Problem2204Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <CycleView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
