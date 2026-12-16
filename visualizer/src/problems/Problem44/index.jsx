import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/wildcard-matching.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import WildcardMatchingScene from './WildcardMatchingScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '44',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input as JSON with string fields s and p',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ s: example.s, p: example.p }) })),
  complexity: 'Time is O(m × n) and space is O(m × n) for text length m and pattern length n (the table). The trace view is limited to 30 characters per string.',
  intuition: 'Fill a table of prefix matches: each cell asks whether a shorter prefix of the text and pattern already matched, and a star either skips a pattern character or absorbs one more text character.',
  question: 'Decide whether a pattern made of letters, ? (one character) and * (any run, including empty) matches the whole text.',
  approaches: [
    { name: 'Bottom-up prefix table', intuition: 'dp[i][j] records whether the first i text characters match the first j pattern characters; a star either skips a pattern character or absorbs one more text character.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

function WildcardMatchingVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <WildcardMatchingScene run={run} step={step} />} />
}

export default withProblemStory(WildcardMatchingVisualizer, storyGuide);
