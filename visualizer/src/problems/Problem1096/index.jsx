import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/brace-expansion-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, inputLabel, complexity, examples as sampleExamples } from './algorithm';
import BraceExpansionIIScene from './BraceExpansionIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '1096',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel,
  examples: [...sampleExamples, ...authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.expression) }))],
  complexity,
  question: 'Expand a brace expression into the distinct words it represents, in sorted order.',
  intuition: 'We read the expression left to right and repeat one step per character: letters extend every prefix, a nested group multiplies prefixes, and a comma closes an alternative. The loop stops at the closing brace or the end of the text.',
  approaches: [
    { name: 'Recursive descent with sets', intuition: 'Each group returns its word set. Adjacent operands multiply prefixes by choices; commas take a union of the alternatives.', time: 'Output-sensitive', space: 'O(words × length)' },
  ],
};

function BraceExpansionIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BraceExpansionIIScene run={run} step={step} />} />;
}

export default withProblemStory(BraceExpansionIIVisualizer, storyGuide);
