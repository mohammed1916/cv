import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/encode-string-with-shortest-length.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import EncodeStringScene from './EncodeStringScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '471',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'String (JSON string of lowercase letters)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.s) })),
  complexity: 'Time is O(n^3) for the substring splits and period checks, with memo entries for O(n^2) substrings. Space is O(n^2) for the memo. The visual is capped at 16 letters.',
  question: 'Given a string of lowercase letters, write it in the shortest form that uses k[block] for repeated blocks, and return that shortest encoding.',
  approaches: [
    { name: 'Memoised split and repeat', intuition: 'For each substring, compare keeping it, splitting it into two solved halves, and writing it as a repeated solved block. Store the best result per substring.', time: 'O(n^3)', space: 'O(n^2)' },
  ],
}

function EncodeStringVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <EncodeStringScene run={run} step={step} />} />
}

export default withProblemStory(EncodeStringVisualizer, storyGuide);
