import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/local--506.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import RelativeRanksScene from './RelativeRanksScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '506',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Scores (unique non-negative integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: `Time is O(n log n) for the sort, plus O(n) to write the labels. Space is O(n). The walkthrough is capped at ${VISUAL_LIMIT} scores because each step stores a full snapshot.`,
  question: 'Given a list of unique athlete scores, label each athlete with its rank: the top three get medal names and the others get their rank number as text.',
  approaches: [
    { name: 'Sort indices by score', intuition: 'Sort the positions by score, highest first. The k-th position in that order gets label k, using medal names for the first three.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function RelativeRanksVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderReasoning={() => <p>{"Rank by score while writing labels back to original positions; the first three ranks have special medal labels."}</p>} renderVisual={({ run, step }) => <RelativeRanksScene run={run} step={step} />} />
}

export default RelativeRanksVisualizer;
