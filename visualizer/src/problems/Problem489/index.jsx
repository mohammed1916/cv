import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/robot-room-cleaner.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RobotRoomScene from './RobotRoomScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '489',
  parse: parseInput,
  build: room => assertWorkspaceRun(algorithm, buildTrace(room)),
  inputLabel: 'room (JSON array of rows of 0 and 1; the robot starts at the first 1)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.room) })),
  complexity: 'Each reachable cell is entered once and each of its four directions is probed with a constant number of API calls, so the number of calls is O(cells) with constant factor about 4 turns plus moves per cell. Space is O(cells) for the visited set and the recursion depth.',
  question: 'A robot in a hidden grid can only move forward, turn right, detect whether the cell ahead is open, and clean its current cell. Clean every open cell it can reach, then return to where it started.',
  approaches: [
    { name: 'Backtracking with relative coordinates', intuition: 'Track visited cells relative to the start. At each cell, try the four directions starting from the current facing. Recurse into unvisited open cells, then walk back and restore the facing before trying the next direction.', time: 'O(cells) API calls, constant per cell', space: 'O(cells)' },
  ],
}

function RobotRoomVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RobotRoomScene run={run} step={step} />} />
}

export default withProblemStory(RobotRoomVisualizer, storyGuide);
