import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/the-maze-iii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TheMazeIIIScene from './TheMazeIIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '499',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with maze, ball and hole',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ maze: example.maze, ball: example.ball, hole: example.hole }),
  })),
  complexity: 'With a binary heap, time is O(R·C·log(R·C)) for R×C cells and four rolls per cell. This visual scans the heap linearly to show every candidate, so each pop costs O(heap size). Space is O(R·C) for finalized cells and candidates.',
  question: 'A ball rolls in four directions until it hits a wall or falls into a hole. Return the shortest route to the hole, breaking ties by the smallest letter string, or report "impossible".',
  approaches: [
    { name: 'Dijkstra over (distance, path)', intuition: 'Each state is a cell with the distance and direction string that reached it. Pop the smallest pair, finalize the first pop for each cell, and push the rolls that move the ball.', time: 'O(R·C·log(R·C))', space: 'O(R·C)' },
  ],
}

function TheMazeIIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TheMazeIIIScene run={run} step={step} />} />
}

export default withProblemStory(TheMazeIIIVisualizer, storyGuide);
