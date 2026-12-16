import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-customer-referee.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FindCustomerRefereeScene from './FindCustomerRefereeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '584',
  intuition: 'We test one row at a time, keeping it when its referee is NULL or differs, and repeat until the last row has been tested.',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: {"refereeId", "customers"}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ refereeId: example.refereeId, customers: example.customers }),
  })),
  complexity: 'Time is O(n) for n customer rows: one predicate test per row. Space is O(n) for the result. This is a procedural emulation of a SQL filter, not a database engine.',
  question: 'Given a Customer table with an optional referee_id, list the names of customers whose referee is not a specific customer. Rows with an unknown (NULL) referee still count.',
  approaches: [
    { name: 'Single filtered scan', intuition: 'Test each row once: keep it when referee_id is NULL or differs from the target. The NULL branch must be explicit because NULL never equals or differs from a value in SQL.', time: 'O(n)', space: 'O(n)' },
  ],
}

function FindCustomerRefereeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FindCustomerRefereeScene run={run} step={step} />} />
}

export default withProblemStory(FindCustomerRefereeVisualizer, storyGuide);
