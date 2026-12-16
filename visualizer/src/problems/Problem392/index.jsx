import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/is-subsequence.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SubsequenceScene from './SubsequenceScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '392',
  intuition: 'We move one pointer along s and advance it on each matching letter of t, repeating until s is used up or t ends.',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Strings s (line 1) and t (line 2)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.s}\n${example.t}` })),
  complexity: 'Time is O(|t|): t is scanned once and the pointer in s only moves forward. Space is O(1).',
  question: 'Given strings s and t, decide whether s can be formed by deleting some characters of t without reordering the rest.',
  approaches: [
    { name: 'Two pointers', intuition: 'Scan t once with a pointer into s. Advance the s pointer only on a matching character; if it reaches the end of s, every character was matched in order.', time: 'O(|t|)', space: 'O(1)' },
  ],
}

function SubsequenceVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SubsequenceScene run={run} step={step} />} />
}

export default withProblemStory(SubsequenceVisualizer, storyGuide);
