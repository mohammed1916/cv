import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/number-of-boomerangs.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BoomerangsScene from './BoomerangsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '447',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Points (JSON array of [x, y] pairs)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.points) })),
  intuition: 'We do this step and repeat it until every point has been the pivot once.',
  complexity: 'Time is O(n^2) with one hash-map update per ordered pair of points. Space is O(n) for each pivot map.',
  question: 'Count ordered triples (i, j, k) of distinct points where the pivot i is the same distance from j and from k.',
  approaches: [
    { name: 'Group by squared distance per pivot', intuition: 'Fix the pivot, count how many points share each squared distance, and add twice the group size as each point joins its group.', time: 'O(n^2)', space: 'O(n)' },
  ],
}

function BoomerangsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BoomerangsScene run={run} step={step} />} />
}

export default withProblemStory(BoomerangsVisualizer, storyGuide);
