import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/validate-ip-address.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem468Scene from './Problem468Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '468',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'queryIP (letters, digits, "." and ":")',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.queryIP })),
  complexity: 'Time is O(n) in the length of the query. Space is O(n) for the split groups.',
  question: 'Given a query string, return "IPv4" for a valid dotted decimal address, "IPv6" for a valid colon-separated hexadecimal address, or "Neither" otherwise.',
  approaches: [
    { name: 'Separator, then group checks', intuition: 'Pick the family from the separator, split on it, check the group count, then check each group against that family\'s digit rules.', time: 'O(n)', space: 'O(n)' },
  ],
}

function Problem468Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem468Scene run={run} step={step} />} />
}

export default withProblemStory(Problem468Visualizer, storyGuide);
