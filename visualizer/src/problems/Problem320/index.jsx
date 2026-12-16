import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/generalized-abbreviation.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, MAX_VISUAL_LENGTH } from './algorithm';
import GeneralizedAbbreviationScene from './GeneralizedAbbreviationScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '320',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: `Word (letters, up to ${MAX_VISUAL_LENGTH} for the visual trace)`,
  examples: authoredExamples.map(example => ({ label: example.label, input: example.word })),
  complexity: 'Time is O(n × 2^n) for a word of length n: each of the 2^n abbreviation patterns is built in O(n). Space is O(n) for the recursion path, not counting the output.',
  question: 'Given a word, list every way to replace some runs of letters with their lengths while keeping the other letters. Neighbouring replaced letters merge into one number.',
  approaches: [
    { name: 'Backtracking with a pending count', intuition: 'At each letter, either extend the pending count (abbreviate) or flush the count and keep the letter. Record the string when the word ends.', time: 'O(n × 2^n)', space: 'O(n)' },
  ],
}

function GeneralizedAbbreviationVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <GeneralizedAbbreviationScene run={run} step={step} />} />
}

export default withProblemStory(GeneralizedAbbreviationVisualizer, storyGuide);
