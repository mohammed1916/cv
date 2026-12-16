import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/self-crossing.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SelfCrossingScene from './SelfCrossingScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '335',
  parse: parseInput,
  build: distances => assertWorkspaceRun(algorithm, buildTrace(distances)),
  inputLabel: 'Distances (JSON array, at most 40 in this view)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.distances) })),
  complexity: 'Time O(n) and space O(n) for the input. The check looks only at the five most recent moves, so no geometry is stored in the solver.',
  question: 'Given a sequence of moves that turn left each time (north, west, south, east, repeating), decide whether the path ever meets or crosses an earlier part of itself.',
  approaches: [
    { name: 'Three local patterns', intuition: 'A new move can only meet an earlier move in one of three shapes: it crosses the move three back, it touches the move four back, or it crosses the move five back. Testing those shapes is enough.', time: 'O(n)', space: 'O(1) for the solver' },
  ],
}

function SelfCrossingVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SelfCrossingScene run={run} step={step} />} />
}

export default withProblemStory(SelfCrossingVisualizer, storyGuide);
