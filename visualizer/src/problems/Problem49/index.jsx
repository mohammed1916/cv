import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/group-anagrams.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_MAX_WORDS } from './algorithm';
import GroupAnagramsScene from './GroupAnagramsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '49',
  parse: parseInput,
  build: words => assertWorkspaceRun(algorithm, buildTrace(words)),
  inputLabel: `Words (JSON array of lowercase strings, at most ${VISUAL_MAX_WORDS})`,
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.strs) })),
  complexity: 'Time is O(n × k log k) for n words of length k, from sorting each word. Space is O(n × k) for the map and its word lists.',
  question: 'Group words so that each group holds words that are anagrams of one another.',
  approaches: [
    { name: 'Sorted-letter key', intuition: 'Sort the letters of each word. Words with the same sorted letters are anagrams, so they share a key and a group.', time: 'O(n × k log k)', space: 'O(n × k)' },
  ],
}

function GroupAnagramsVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <GroupAnagramsScene run={run} step={step} />} />
}

export default withProblemStory(GroupAnagramsVisualizer, storyGuide);
