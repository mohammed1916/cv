import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/brick-wall.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BrickWallScene from './BrickWallScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '554',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Wall as a JSON array of rows',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.wall) })),
  complexity: 'Time is O(B) for B bricks, using a hash map of seam positions. Space is O(S) for S distinct seams.',
  question: 'Given rows of bricks with equal total width, choose a vertical line that crosses the fewest bricks, and return that count.',
  intuition: 'We walk each row and repeat the seam count until every row is read, then take the seam that the most rows share.',
  approaches: [
    { name: 'Count seams in a hash map', intuition: 'A line that crosses no brick lies on a seam. The seam shared by the most rows crosses the fewest bricks: rows minus that count.', time: 'O(B)', space: 'O(S)' },
  ],
}

function BrickWallVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BrickWallScene run={run} step={step} />} />
}

export default withProblemStory(BrickWallVisualizer, storyGuide);
