import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import EscapeALargeMazeScene from './EscapeALargeMazeScene';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

// Authored presets: none is copied from the problem statement.
const examples = [
  { label: 'Three-wall pocket', input: '{"blocked":[[0,2],[1,1],[2,0]],"source":[0,0],"target":[5,5]}' },
  { label: 'Empty large grid', input: '{"blocked":[],"source":[0,0],"target":[123456,654321]}' },
  { label: 'Enclosed target', input: '{"blocked":[[4,5],[5,4],[6,5],[5,6]],"source":[0,0],"target":[5,5]}' },
  { label: 'Open detour', input: '{"blocked":[[1,0],[1,1],[1,2]],"source":[0,0],"target":[3,1]}' },
  { label: 'Source equals target', input: '{"blocked":[],"source":[0,0],"target":[0,0]}' },
  { label: 'Single wall, far target', input: '{"blocked":[[0,1]],"source":[0,0],"target":[999999,999999]}' },
  { label: 'Six-cell pocket, four walls', input: '{"blocked":[[0,3],[1,2],[2,1],[3,0]],"source":[0,0],"target":[999999,999999]}' },
];

const definition = {
  ...algorithm,
  number: '1036',
  intuition: 'We search outward from the start and, if needed, from the goal, and repeat until one search reaches the other or proves its side is walled in.',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON with blocked, source and target',
  examples,
  complexity: 'Time is O(k^2) for k blocked cells: each search stops after at most k(k-1)/2 + 1 cells. Space is O(k^2).',
  question: 'Decide whether a route exists between two cells on a huge grid where only a few cells are blocked.',
  approaches: [
    { name: 'Two capped searches', intuition: 'k walls enclose at most k(k-1)/2 cells. Search from the start; if it escapes the bound or reaches the goal, search from the goal the same way.', time: 'O(k^2)', space: 'O(k^2)' },
  ],
};

function EscapeALargeMazeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <EscapeALargeMazeScene run={run} step={step} />} />;
}

export default withProblemStory(EscapeALargeMazeVisualizer, storyGuide);
