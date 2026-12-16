import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--875.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import KokoEatingBananasScene from './KokoEatingBananasScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '875',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with piles and h',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(p log(max pile)) for p piles, because each probe sums the hours of every pile. Space is O(1).',
  question: 'Piles of bananas must all be eaten within h hours. Each hour, the eater picks one pile and eats up to a fixed number of bananas from it. Find the smallest eating speed that finishes in time.',
  approaches: [
    { name: 'Binary search on speed', intuition: 'If a speed works, every faster speed also works, so search the least working speed between 1 and the largest pile.', time: 'O(p log(max pile))', space: 'O(1)' },
  ],
}

function KokoEatingBananasVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <KokoEatingBananasScene run={run} step={step} />} />
}

export default withProblemStory(KokoEatingBananasVisualizer, storyGuide);
