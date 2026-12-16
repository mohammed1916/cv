import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import DigGridView from './DigGridView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2201',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with n, artifacts and dig, e.g. {"n":2,"artifacts":[[0,0,0,0]],"dig":[[0,0]]}',
  url: 'https://leetcode.com/problems/count-artifacts-that-can-be-extracted/',
  complexity: 'O(d + total artifact area) time with a hash set of dug cells. This visualization caps the grid at 6 by 6 and artifacts at 5.',
  question: "Count the rectangular artifacts that can be fully uncovered after a set of dig operations.",
  approaches: [
    { name: "Count dug cells per artifact", intuition: "Mark the dug cells in a grid, then count an artifact as extractable when all of its cells are dug.", time: "O(n * area + d)", space: "O(m * n)" },
  ],
  examples: [
    { label: 'Shared dug cell', input: '{"n":3,"artifacts":[[0,0,0,1],[0,1,1,1]],"dig":[[0,0],[0,1]]}' },
    { label: 'One cell short', input: '{"n":3,"artifacts":[[0,0,1,2]],"dig":[[0,0],[0,1],[0,2],[1,0],[1,1]]}' },
    { label: 'Repeated digs', input: '{"n":3,"artifacts":[[0,0,1,0]],"dig":[[0,0],[0,0],[0,0]]}' },
    { label: 'Bottom row and corner', input: '{"n":2,"artifacts":[[1,0,1,1],[0,0,0,0]],"dig":[[1,0],[1,1],[0,0]]}' },
    { label: 'Long run: 6 by 6 grid', input: '{"n":6,"artifacts":[[0,0,1,1],[2,3,2,5],[4,0,5,0],[3,3,5,5]],"dig":[[0,0],[0,1],[1,0],[1,1],[2,3],[2,4],[2,5],[4,0],[5,0]]}' },
  ],
}

export default function Problem2201Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <DigGridView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
