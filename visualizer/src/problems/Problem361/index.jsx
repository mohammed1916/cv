import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--361.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BombEnemyScene from './Problem361Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '361',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON grid of rows: "0" empty, "E" enemy, "W" wall',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.grid) })),
  complexity: 'Time is O(m × n): each row and column segment is counted once. Space is O(n) for the column counters.',
  question: 'Place one bomb on an empty cell so that it destroys the most enemies in the four directions before a wall blocks it.',
  approaches: [
    { name: 'Segment counts reused per cell', intuition: 'Count enemies once per row segment and once per column segment, then each empty cell adds its row and column counts.', time: 'O(m × n)', space: 'O(n)' },
  ],
}

function BombEnemyVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BombEnemyScene run={run} step={step} />} />
}

export default withProblemStory(BombEnemyVisualizer, storyGuide);
