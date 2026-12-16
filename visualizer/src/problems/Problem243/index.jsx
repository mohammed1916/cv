import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/shortest-word-distance.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ShortestWordDistanceScene from './ShortestWordDistanceScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '243',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object {"words": [...], "word1": "...", "word2": "..."}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ words: example.input[0], word1: example.input[1], word2: example.input[2] }) })),
  complexity: 'Time is O(n) for n words: one pass. Space is O(1) for the two latest indexes.',
  question: 'Given a list of words and two different words that occur in it, return the smallest distance between an occurrence of one and an occurrence of the other.',
  approaches: [
    { name: 'Track the latest index of each word', intuition: 'Scan once. Each time one target word appears, measure its gap to the latest index of the other word.', time: 'O(n)', space: 'O(1)' },
    { name: 'Compare every pair of positions', intuition: 'Check all occurrence pairs. It is correct but repeats work.', time: 'O(n²)', space: 'O(1)' },
  ],
}

function ShortestWordDistanceVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ShortestWordDistanceScene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Only the latest index of each target word matters, because the nearest pair always uses the most recent occurrence.</p>
  </>} />
}

export default withProblemStory(ShortestWordDistanceVisualizer, storyGuide);
