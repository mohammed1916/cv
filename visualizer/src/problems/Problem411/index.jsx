import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--411.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import AbbreviationSearchScene from './AbbreviationSearchScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '411',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Word on line 1, one dictionary word per line after it',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: [example.word, ...example.dictionary].join('\n'),
  })),
  complexity: 'Time is exponential in the word length n in the worst case, because there are up to 2^n keep-or-replace choices, and each complete candidate is checked against every dictionary word. Pruning by the best length cuts many branches. Space is O(n) for the recursion path.',
  question: 'Find the shortest abbreviation of a word that no dictionary word of the same length also matches, where digit runs replace that many letters.',
  approaches: [
    { name: 'Backtracking with pruning', intuition: 'Choose for each position between keeping a letter and replacing a run by its length. Keep the shortest complete candidate that no same-length dictionary word matches, and stop any branch already at least as long as the best.', time: 'Exponential in n, pruned by the best length', space: 'O(n)' },
  ],
}

function MinUniqueAbbreviationVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <AbbreviationSearchScene run={run} step={step} />} />
}

export default withProblemStory(MinUniqueAbbreviationVisualizer, storyGuide);
