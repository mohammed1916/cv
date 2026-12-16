import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/output-contest-matches.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import OutputContestMatchesScene from './OutputContestMatchesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  intuition: 'We do this step and repeat it until one bracket string is left: each round pairs mirrored teams and writes the matches as the next round.',
  number: '544',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Number of teams (a power of two)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n) string pieces per round summed over log n rounds, about O(n log n) characters written. Space is O(n) for the teams in one round. The visual view is limited to 16 teams.',
  question: 'Given n teams that are a power of two, seeded 1 to n, write the elimination bracket as a string. Each match is written as "(left,right)", with the first round pairing opposite ends.',
  approaches: [
    { name: 'Pair opposite ends each round', intuition: 'Pair the team at position i with the mirrored position, write the match, and repeat on the matches until one bracket string is left.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function OutputContestMatches() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <OutputContestMatchesScene run={run} step={step} />} />
}

export default withProblemStory(OutputContestMatches, storyGuide);
