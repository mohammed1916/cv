import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/max-points-on-aline.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MaxPointsOnALineScene from './MaxPointsOnALineScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '149',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'points (JSON array of [x, y] pairs)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.points) })),
  complexity: 'Time is O(n^2 log C) for n points with coordinates up to C, because each pair costs one gcd. Space is O(n) for one anchor\'s direction table.',
  question: 'Given distinct points on a plane, find the largest number of them that lie on one straight line.',
  approaches: [
    { name: 'Anchor and reduced direction', intuition: 'Fix each point as an anchor, reduce the offset to every later point by its gcd and sign, and count equal directions. A bucket of c points gives a line of c + 1.', time: 'O(n^2 log C)', space: 'O(n)' },
  ],
}

function MaxPointsOnALineVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MaxPointsOnALineScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><MaxPointsOnALineVisualizer /></StoryGuideContext.Provider>
}
