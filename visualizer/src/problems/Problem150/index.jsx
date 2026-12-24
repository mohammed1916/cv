import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/eval-rpn.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import EvalRPNScene from './EvalRPNScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '150',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tokens (JSON array of strings)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.tokens) })),
  complexity: 'Time is O(n) for n tokens, because each token is pushed once and popped at most once. Space is O(n) for the stack.',
  question: 'Evaluate an expression written in postfix (reverse Polish) notation, where each operator applies to the two values before it.',
  intuition: 'Keep numbers on a stack. Each operator takes the two newest values, combines them, and puts the result back.',
  approaches: [
    { name: 'Stack evaluation', intuition: 'Push numbers. When an operator appears, pop the right and left operands, apply the operator, and push the result.', time: 'O(n)', space: 'O(n)' },
  ],
}

function EvalRPNVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <EvalRPNScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><EvalRPNVisualizer /></StoryGuideContext.Provider>
}
