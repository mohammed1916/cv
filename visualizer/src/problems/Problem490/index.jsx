import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/the-maze.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MazeScene from './MazeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '490',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with maze (0 empty, 1 wall), start [row, col], destination [row, col]',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ maze: example.maze, start: example.start, destination: example.destination }),
  })),
  complexity: 'Time is O(m n) stopping cells, each rolled in four directions, so O(4 m n) rolls with each roll costing up to O(max(m, n)) steps. Space is O(m n) for the visited set and the queue.',
  question: 'A ball rolls through a maze and only stops when the next cell is a wall or the edge. Can it stop exactly on the destination starting from the start?',
  approaches: [
    { name: 'Breadth-first search over stopping cells', intuition: 'The only useful states are stopping cells. From each one, roll in each direction to its stopping cell, and visit unseen stops in breadth-first order. A pass over the destination does not count.', time: 'O(m n) stops with a roll per direction', space: 'O(m n)' },
  ],
}

function MazeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MazeScene run={run} step={step} />} />
}

export default withProblemStory(MazeVisualizer, storyGuide);
