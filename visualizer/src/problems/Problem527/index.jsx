import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/word-abbreviation.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import WordAbbreviationScene from './WordAbbreviationScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '527',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'words (JSON array of distinct lowercase words)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.dict) })),
  complexity: 'Time is roughly O(rounds × n × L) for n words of length up to L, where each round rebuilds every abbreviation. Space is O(n × L) for the values and groups.',
  question: 'Abbreviate each word as first letter, omitted-letter count, last letter, using the shortest prefix that keeps every abbreviation unique. Keep a word whole when its abbreviation would not be shorter.',
  approaches: [
    { name: 'Lengthen clashing prefixes until unique', intuition: 'Abbreviate every word with a one-letter prefix, group equal abbreviations, lengthen the prefix of every word in a clash, and repeat until no group has two members.', time: 'O(rounds × n × L)', space: 'O(n × L)' },
  ],
}

function WordAbbreviationVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <WordAbbreviationScene run={run} step={step} />} />
}

export default withProblemStory(WordAbbreviationVisualizer, storyGuide);
