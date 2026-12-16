import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import SheetView from './SheetView'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import storyguide from './storyGuide.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2194',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'A range such as A1:C2',
  url: 'https://leetcode.com/problems/cells-in-a-range-on-an-excel-sheet/',
  complexity: 'O(rows * columns) time for the output, which is the size of the range. The page caps columns at F.',
  question: "List every cell in a rectangular range of a spreadsheet given by its two corner cells, such as A1 to B3.",
  approaches: [
    { name: "Nested loops over columns and rows", intuition: "Convert the corners to column letters and row numbers, then walk the rectangle row by row.", time: "O(area)", space: "O(area)" },
  ],
  examples: [
    { label: 'Block', input: 'A1:C2' },
    { label: 'Single cell', input: 'D4:D4' },
    { label: 'One row', input: 'B3:C3' },
    { label: 'Full width', input: 'A1:F9' },
    { label: 'Tall column', input: 'E2:E9' },
    { label: 'Single corner cell', input: 'F1:F1' },
  ],
}

export default function Problem2194Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <SheetView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
