import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/split-strings.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SplitStringsScene from './SplitStringsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '555',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Strings as a JSON array',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.strs) })),
  complexity: 'Time is O(k × L²) for k strings of total length L when each candidate is built in full. Space is O(L).',
  question: 'Strings form a loop, each may be used reversed, and the loop is cut once. Return the largest string that a cut can produce.',
  intuition: 'We try each string in both orientations and repeat every cut position until all choices are checked, keeping the largest string.',
  approaches: [
    { name: 'Cut inside each string in both orientations', intuition: 'The cut lies inside one string. Every other string is best in the orientation max(s, reverse(s)), so only the cut string needs trying both ways and every cut position.', time: 'O(k × L²)', space: 'O(L)' },
  ],
}

function SplitStringsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SplitStringsScene run={run} step={step} />} />
}

export default withProblemStory(SplitStringsVisualizer, storyGuide);
