import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import FloorView from './FloorView'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2209',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with floor, numCarpets and carpetLen, e.g. {"floor":"1001011","numCarpets":2,"carpetLen":2}',
  url: 'https://leetcode.com/problems/minimum-white-tiles-after-covering-with-carpets/',
  complexity: 'O(n * numCarpets) time and space for the table. The page caps the floor at 12 tiles, carpets at 3 and carpet length at 4.',
  question: "Cover a row of tiles that contain white and black tiles with carpets so the number of visible white tiles is as small as possible.",
  approaches: [
    { name: "Dynamic programming over tiles and carpets used", intuition: "For each prefix and carpet count, keep the fewest white tiles left visible; a carpet covers a run of tiles.", time: "O(n * k)", space: "O(n * k)" },
  ],
  examples: [
    { label: 'Mixed floor', input: '{"floor":"1001011","numCarpets":2,"carpetLen":2}' },
    { label: 'Carpet covers a white run', input: '{"floor":"0110","numCarpets":1,"carpetLen":2}' },
    { label: 'No carpets', input: '{"floor":"1011","numCarpets":0,"carpetLen":2}' },
    { label: 'Overlapping carpets', input: '{"floor":"10111","numCarpets":2,"carpetLen":3}' },
    { label: 'Longer floor', input: '{"floor":"110010110100","numCarpets":2,"carpetLen":3}' },
  ],
}

export default function Problem2209Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <FloorView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
