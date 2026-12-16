import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--390.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import EliminationRowScene from './EliminationRowScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '390',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (whole number)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(log n) because the row halves each round. Space is O(1). The row view is a visual limit only for n up to 64.',
  intuition: 'We do this step and repeat it, halving the row each round, until one number remains. Track only the head and the gap, not the whole row.',
  question: 'Numbers 1 to n are written in a row. Repeatedly remove every other number, alternating the starting side, until one remains. Return that last number.',
  approaches: [
    { name: 'Head and step', intuition: 'Track only the first survivor (head) and the gap between survivors (step). Each round the gap doubles and the head moves only when the removal takes the first number.', time: 'O(log n)', space: 'O(1)' },
  ],
}

function EliminationVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <EliminationRowScene run={run} step={step} />} />
}

export default withProblemStory(EliminationVisualizer, storyGuide);
