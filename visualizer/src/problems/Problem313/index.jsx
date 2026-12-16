import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/super-ugly-number.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SuperUglyNumberScene from './SuperUglyNumberScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '313',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input as JSON: { "n": 12, "primes": [2, 7, 13, 19] }',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ n: example.n, primes: example.primes }) })),
  complexity: 'Time is O(n × p) for n terms and p primes, because each new term checks every prime pointer. Space is O(n + p).',
  question: 'Given a list of distinct primes, find the n-th positive integer whose prime factors all come from that list. The number 1 counts as the first term.',
  intuition: 'Keep one pointer per prime into the sequence. Each prime proposes its next product, the smallest proposal becomes the next term, and only the primes that proposed it move on.',
  approaches: [
    { name: 'Multi-pointer merge', intuition: 'Keep one pointer per prime into the sequence. The next term is the smallest prime × sequence value, and the pointers that produced it move on.', time: 'O(n × p)', space: 'O(n + p)' },
    { name: 'Heap of products', intuition: 'Push products into a min-heap and skip duplicates. Also correct, with a logarithmic factor from the heap.', time: 'O(n × p × log(n × p))', space: 'O(n × p)' },
  ],
}

function SuperUglyNumberVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SuperUglyNumberScene run={run} step={step} />} />
}

export default withProblemStory(SuperUglyNumberVisualizer, storyGuide);
