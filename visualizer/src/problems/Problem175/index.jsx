import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/combine-two-tables.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CombineTwoTablesScene from './CombineTwoTablesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '175',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tables (JSON object with person and address arrays)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ person: example.person, address: example.address }) })),
  complexity: 'Time is O(P × A) for P people and A addresses with a nested scan, or O(P + A) with a hash index on personId. Space is O(P + A) for the output.',
  question: 'Given a Person table and an Address table, report each person\'s first name, last name, city and state. A person with no address still appears, with NULL city and state.',
  approaches: [
    { name: 'LEFT JOIN', intuition: 'Join on personId and keep unmatched people. Each person contributes one row per matching address, or one row with NULLs.', time: 'O(P × A) nested scan', space: 'O(P + A)' },
  ],
}

function CombineTwoTablesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CombineTwoTablesScene run={run} step={step} />} />
}

export default withProblemStory(CombineTwoTablesVisualizer, storyGuide);
