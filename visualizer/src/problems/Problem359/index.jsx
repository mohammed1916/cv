import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/logger-rate-limiter.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LoggerRateLimiterScene from './Problem359Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '359',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON {"requests": [{"timestamp", "message"}], "threshold"}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ requests: example.requests, threshold: example.threshold }) })),
  complexity: 'Time is O(1) expected per request with a hash map. Space is O(d) for d distinct messages.',
  question: 'Decide for each timestamped message whether it may be printed, allowing a message again only once the threshold has passed since its last print.',
  approaches: [
    { name: 'Hash map of last print time', intuition: 'Store the last accepted timestamp per message; accept when the gap is at least the threshold.', time: 'O(1) per request', space: 'O(d)' },
  ],
}

function LoggerRateLimiterVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LoggerRateLimiterScene run={run} step={step} />} />
}

export default withProblemStory(LoggerRateLimiterVisualizer, storyGuide);
