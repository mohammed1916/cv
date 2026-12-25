import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/next-greater-element-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import NextGreaterElementIIScene from './NextGreaterElementIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '503',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Array (comma-separated integers, circular)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.text })),
  complexity: `Time is O(n) for n elements: each index is pushed once and popped at most once across the two passes. Space is O(n) for the stack and result. The walkthrough is capped at ${VISUAL_LIMIT} elements because each step stores a full snapshot.`,
  intuition: 'We walk the circle twice, keep waiting positions on a stack, and repeat until every position has either found a larger value or is known to have none.',
  question: 'For each position of a circular list of integers, find the first larger value reached by walking forward and wrapping around, or -1 if none exists.',
  approaches: [
    { name: 'Monotonic stack over two passes', intuition: 'Walk the array twice so the wrap-around is covered. Keep indices whose answer is unknown on a stack of decreasing values; a larger value resolves every smaller top it meets.', time: 'O(n)', space: 'O(n)' },
  ],
}

function NextGreaterElementIIVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderReasoning={() => <p>{"A circular second pass may resolve pending indices but must not append duplicate answer positions."}</p>} renderVisual={({ run, step }) => <NextGreaterElementIIScene run={run} step={step} />} />
}

export default NextGreaterElementIIVisualizer;
