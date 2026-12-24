import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/spiral-matrix-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SpiralMatrixIIScene from './SpiralMatrixIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '59',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (integer from 1 to 20)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n²): every cell is written once. Space is O(n²) for the output matrix.',
  question: 'Given n, fill an n × n matrix with the numbers 1 to n² in clockwise spiral order, starting at the top-left corner.',
  approaches: [
    { name: 'Shrinking boundaries', intuition: 'Keep top, bottom, left and right. Fill one side at a time, then move that boundary inward. Stop when the rectangle is empty.', time: 'O(n²)', space: 'O(n²)' },
  ],
}

function SpiralMatrixIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SpiralMatrixIIScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><SpiralMatrixIIVisualizer /></StoryGuideContext.Provider>
}
