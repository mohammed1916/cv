import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/assign-cookies.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CookieMatchScene from './CookieMatchScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '455',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Line 1: greed factors. Line 2: cookie sizes (up to 12 each in this visual)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: `${example.greed.join(',')}\n${example.cookies.join(',')}`,
  })),
  complexity: 'Time is O(n log n + m log m) for sorting children and cookies, then O(n + m) for the scan. Space is O(log n + log m) for the sort, excluding the output.',
  question: 'Each child has a greed factor and each cookie has a size. A child is satisfied when they receive a cookie at least as large as their greed factor, and each cookie can go to at most one child. Maximise the number of satisfied children.',
  approaches: [
    { name: 'Sort both and two pointers', intuition: 'Give the least demanding child the smallest cookie that satisfies them. A cookie too small for the current child cannot satisfy anyone later, so it is skipped.', time: 'O(n log n + m log m)', space: 'O(log n + log m)' },
  ],
}

function CookieMatchVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CookieMatchScene run={run} step={step} />} />
}

export default withProblemStory(CookieMatchVisualizer, storyGuide);
