import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/minimum-number-of-arrows-to-burst-balloons.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BalloonArrowsScene from './BalloonArrowsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '452',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Balloons as [start,end] pairs (up to 12 in this visual)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: example.points.map(([start, end]) => `[${start},${end}]`).join(' '),
  })),
  complexity: 'Time is O(n log n) for sorting the balloons by right end, then O(n) for the sweep. Space is O(log n) to O(n) depending on the sort implementation.',
  question: 'Given horizontal balloon intervals, find the fewest arrow shots that pop every balloon. An arrow shot at x pops every balloon whose interval contains x.',
  approaches: [
    { name: 'Greedy by earliest right end', intuition: 'Sort by right end. Shoot at the earliest end, then reuse that arrow for every balloon that starts no later than it; a balloon that starts after it needs a new arrow.', time: 'O(n log n)', space: 'O(log n) to O(n)' },
  ],
}

function BalloonArrowsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BalloonArrowsScene run={run} step={step} />} />
}

export default withProblemStory(BalloonArrowsVisualizer, storyGuide);
