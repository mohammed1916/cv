import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from './minimumSumSquaredDifferenceExamples';
import MinimumSumSquaredDifferenceScene from './MinimumSumSquaredDifferenceScene';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '2333',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON with nums1, nums2, k1 and k2',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums1: example.nums1, nums2: example.nums2, k1: example.k1, k2: example.k2 }),
  })),
  complexity: 'Time is O(n log V) for n pairs and maximum difference V: each binary-search probe costs O(n). Space is O(n).',
  question: 'Spend at most k1 operations on nums1 and k2 on nums2, each a unit change, to minimise the sum of squared differences.',
  approaches: [
    { name: 'Binary search on a threshold', intuition: 'Lower the largest differences first. Binary search the smallest threshold whose cost fits the budget, then spend any leftovers on differences equal to it.', time: 'O(n log V)', space: 'O(n)' },
  ],
};

function MinimumSumSquaredDifferenceVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
    />
  );
}

const renderVisual = ({ run, step }) => <MinimumSumSquaredDifferenceScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default MinimumSumSquaredDifferenceVisualizer;
