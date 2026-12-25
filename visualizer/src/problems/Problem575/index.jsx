import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/distribute-candies.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DistributeCandiesScene from './DistributeCandiesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '575',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Candy types (JSON array, even length)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.candies) })),
  complexity: 'Time is O(n) with a hash set. Space is O(d) for d distinct types.',
  question: 'Alice may eat half of the candies. Each candy has a type. Return the most distinct types she can eat.',
  approaches: [
    { name: 'Set of distinct types', intuition: 'Count the distinct types across the array, then cap the count at n/2. Alice can always pick one candy of each of the first n/2 types she needs.', time: 'O(n)', space: 'O(d)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <DistributeCandiesScene run={run} step={step} />

// The reasoning line is the trace's own explanation of the frame (why, then what happened).
const renderReasoning = ({ step }) => <p>{[step.why, step.message].filter(Boolean).join(' ')}</p>

// Edge cases whose example input parses with this folder's parse step; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function DistributeCandiesVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderReasoning={renderReasoning} renderVisual={renderVisual} />
}

export default DistributeCandiesVisualizer;
