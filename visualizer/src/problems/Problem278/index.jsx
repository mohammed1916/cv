import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/first-bad-version.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FirstBadScene from './FirstBadScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '278',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n and first bad version (n,bad)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.n},${example.bad}` })),
  complexity: 'Time is O(log n) API calls and O(1) extra space.',
  question: 'Versions 1 to n are released in order. Once one version is bad, every later version is bad. Find the first bad version with as few calls to the hidden isBadVersion(v) API as possible.',
  approaches: [
    { name: 'Binary search with lo, hi', intuition: 'Probe the middle. A bad answer keeps mid in the window (hi = mid); a good answer discards it (lo = mid + 1).', time: 'O(log n)', space: 'O(1)' },
  ],
}

function FirstBadVersionVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FirstBadScene run={run} step={step} />} />
}

export default withProblemStory(FirstBadVersionVisualizer, storyGuide);
