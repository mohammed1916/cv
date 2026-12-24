import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/min-stack.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MinStackScene from './MinStackScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '155',
  parse: parseInput,
  build: ops => assertWorkspaceRun(algorithm, buildTrace(ops)),
  inputLabel: 'Operations as a JSON array of push, pop, top and getMin',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.ops) })),
  complexity: 'Every operation takes O(1) time. Space is O(n) for the two stacks.',
  question: 'Design a stack that supports push, pop, top and retrieving the minimum value in constant time.',
  intuition: 'We apply each operation in turn and repeat until the last one, and every push also stores the minimum at its depth.',
  approaches: [
    { name: 'Parallel minimum stack', intuition: 'Store with each value the smallest value at or below it, so the top of the companion stack is always the current minimum.', time: 'O(1) per operation', space: 'O(n)' },
  ],
}

function MinStackVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MinStackScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><MinStackVisualizer /></StoryGuideContext.Provider>
}
