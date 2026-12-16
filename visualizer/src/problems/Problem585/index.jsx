import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/investments-2016.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import InvestmentsScene from './InvestmentsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '585',
  intuition: "We count shared values and unique locations first, then add each qualifying row's total, and repeat until the last row is read.",
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of {pid, tiv_2015, tiv_2016, lat, lon}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.data) })),
  complexity: 'Time is O(n) with hash-based counts: one pass per grouping plus one filtered pass. Space is O(n) for the two count tables. This is a procedural emulation of a SQL query.',
  question: 'Sum the later-year value of each policy whose earlier-year value is shared with at least one other policy and whose coordinates appear only once.',
  approaches: [
    { name: 'Two group counts, then one filter', intuition: 'Count each tiv_2015 value and each (lat, lon) pair once. A row qualifies when its tiv_2015 count is above one and its location count is exactly one.', time: 'O(n)', space: 'O(n)' },
  ],
}

function InvestmentsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <InvestmentsScene run={run} step={step} />} />
}

export default withProblemStory(InvestmentsVisualizer, storyGuide);
