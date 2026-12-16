import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/circular-array-loop.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import CircularArrayLoopScene from './CircularArrayLoopScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '457',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: `Non-zero integers, comma separated (up to ${VISUAL_LIMIT} drawn)`,
  examples: authoredExamples.map(example => ({ label: example.label, input: example.nums.join(', ') })),
  complexity: 'Time is O(n^2) in the worst case because each start walks up to n steps. Space is O(1) beyond the pointers.',
  question: 'On a circular array of non-zero integers where each value is a jump length, decide whether some cycle of jumps keeps one direction and visits more than one index.',
  approaches: [
    { name: 'Fast and slow pointers from each start', intuition: 'Move slow one valid step and fast two valid steps. A meeting proves a same-direction cycle. Steps that change direction or self-loop are rejected.', time: 'O(n^2)', space: 'O(1)' },
    { name: 'Restricted walk with a visited set', intuition: 'Walk each start while the direction holds and stop on a repeat. Used as the test oracle.', time: 'O(n^2)', space: 'O(n)' },
  ],
}

function CircularArrayLoopVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CircularArrayLoopScene run={run} step={step} />} />
}

export default withProblemStory(CircularArrayLoopVisualizer, storyGuide);
