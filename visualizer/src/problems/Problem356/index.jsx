import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--356.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LineReflectionScene from './LineReflectionScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '356',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Points as x,y separated by ; (for example 1,2; 9,2)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: example.points.map(([x, y]) => `${x},${y}`).join('; '),
  })),
  complexity: 'Time is O(n) with a hash set of points. Space is O(n) for the set.',
  question: 'Decide whether some vertical line mirrors the set of points onto itself.',
  approaches: [
    { name: 'Min and max x with a point set', intuition: 'The mirror sum must be min x + max x. Check that every point has a partner with the same y at that sum.', time: 'O(n)', space: 'O(n)' },
  ],
}

function LineReflectionVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LineReflectionScene run={run} step={step} />} />
}

export default withProblemStory(LineReflectionVisualizer, storyGuide);
