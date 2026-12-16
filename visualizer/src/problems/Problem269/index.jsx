import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/269.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem269Scene from './Problem269Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '269',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Words (JSON array of lowercase words)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(C) where C is the total number of characters across the words (plus the edges, at most alphabet² per pair). Space is O(U + E) for the alphabet U and edges E.',
  question: 'Given words sorted in an unknown alien language, derive one letter order that makes the list sorted, or report that no order exists.',
  approaches: [
    { name: 'Edges plus topological sort', intuition: 'Each neighbouring pair fixes the order of its first differing letters. Topologically sort those edges; leftover letters mean a cycle.', time: 'O(C + U + E)', space: 'O(U + E)' },
  ],
}

function Problem269Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem269Scene run={run} step={step} />} />
}

export default withProblemStory(Problem269Visualizer, storyGuide);
