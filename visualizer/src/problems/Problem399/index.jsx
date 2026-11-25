import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/evaluate-division.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import EvaluateDivisionScene from './EvaluateDivisionScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '399',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input JSON: {"equations": [[a, b]], "values": [v], "queries": [[c, d]]}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ equations: example.equations, values: example.values, queries: example.queries }),
  })),
  complexity: 'Time is O(E + Q·(V + E)) for E equations, Q queries and V variables, because each query runs a DFS over the graph. Space is O(V + E).',
  question: 'Given chained ratios a/b = v and some query ratios, find each query ratio from the equations, or -1 when it cannot be determined.',
  approaches: [
    { name: 'Weighted graph with DFS per query', intuition: 'Each equation is two directed edges (one for each direction). A query multiplies the weights along any path from numerator to denominator.', time: 'O(Q·(V + E))', space: 'O(V + E)' },
  ],
}

function EvaluateDivisionVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <EvaluateDivisionScene run={run} step={step} />} />
}

export default withProblemStory(EvaluateDivisionVisualizer, storyGuide);
