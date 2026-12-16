import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/heaters.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import HeaterLineScene from './HeaterLineScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '475',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Houses and heaters (JSON object)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ houses: example.houses, heaters: example.heaters }) })),
  complexity: 'Time is O(H log H + K log K) for H houses and K heaters, dominated by sorting; the pointer pass is linear. Space is O(1) beyond the sorted copies. The visual is capped at 12 houses and 12 heaters.',
  question: 'Given house positions and heater positions on a line, find the smallest shared heating radius so that every house is within the radius of some heater.',
  approaches: [
    { name: 'Sort and move one pointer', intuition: 'Sort both lists. For each house in order, advance the heater pointer while the next heater is no farther away. The answer is the largest distance seen.', time: 'O(H log H + K log K)', space: 'O(1) extra' },
  ],
}

function HeatersVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <HeaterLineScene run={run} step={step} />} />
}

export default withProblemStory(HeatersVisualizer, storyGuide);
