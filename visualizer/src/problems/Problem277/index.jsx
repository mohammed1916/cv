import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/277.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CelebrityScene from './CelebrityScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '277',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Knows matrix (JSON array of 0/1 rows; row a, column b = knows(a, b))',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input[0]) })),
  complexity: 'Time is O(n) calls to knows (at most 3n - 3 for the two passes). Space is O(1).',
  question: 'Find the one person whom everybody knows and who knows nobody. Only the knows(a, b) oracle may be used, and -1 is returned when no celebrity exists.',
  approaches: [
    { name: 'Candidate elimination, then verify', intuition: 'Each knows(candidate, person) that is true removes the candidate, so one survivor remains; then check that survivor in one more pass.', time: 'O(n)', space: 'O(1)' },
  ],
}

function CelebrityVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CelebrityScene run={run} step={step} />} />
}

export default withProblemStory(CelebrityVisualizer, storyGuide);
