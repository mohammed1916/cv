import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/288.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import UniqueAbbreviationScene from './UniqueAbbreviationScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '288',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: [dictionary, queries]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Building the index takes O(total length of the dictionary words). Each query costs O(length of the query) to abbreviate and one bucket lookup, and the bucket holds only words that share its abbreviation.',
  question: 'Given a dictionary of words, answer for each query whether its abbreviation is unique: no other dictionary word may share that abbreviation.',
  approaches: [
    { name: 'Index by abbreviation', intuition: 'Group dictionary words by abbreviation once. A query is then answered from its bucket alone: unique if the bucket is empty or holds only the query itself.', time: 'O(total length) to build, O(query length) per query', space: 'O(total length)' },
  ],
}

function UniqueWordAbbreviation() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <UniqueAbbreviationScene run={run} step={step} />} />
}

export default withProblemStory(UniqueWordAbbreviation, storyGuide);
