import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/base-7.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Base7Scene from './Base7Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '504',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Integer num',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.num) })),
  complexity: 'Time is O(log7 |num|), about 9 divisions for the largest allowed value. Space is O(log7 |num|) for the digits.',
  intuition: 'We divide by 7 and keep the remainders, repeating until nothing is left to divide, then read the remainders back in reverse.',
  question: 'Given an integer, return its representation in base 7 as a string, with a minus sign for negative values.',
  approaches: [
    { name: 'Repeated division by 7', intuition: 'Each remainder mod 7 is the next base-7 digit from the right. Convert the absolute value, then add the sign.', time: 'O(log7 |num|)', space: 'O(log7 |num|)' },
  ],
}

function Base7Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Base7Scene run={run} step={step} />} />
}

export default withProblemStory(Base7Visualizer, storyGuide);
