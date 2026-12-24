import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/word-ladder-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import WordLadderScene from './WordLadderScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '126',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Object: beginWord, endWord, wordList (JSON)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ beginWord: example.beginWord, endWord: example.endWord, wordList: example.wordList }),
  })),
  intuition: 'We expand one layer of words at a time and repeat until endWord shows up in a layer or no new words are left.',
  complexity: 'Let L be the word length and N the number of words. Building the layers costs O(N × L × 26) in this formulation. The number of returned sequences can grow exponentially, so the output size can dominate.',
  question: 'Given a begin word, an end word and a word list of equal-length lowercase words, return every shortest sequence of words where each step changes exactly one letter and every word after the begin word is in the list.',
  approaches: [
    { name: 'BFS layers with parent links, then backtrack', intuition: 'Breadth-first search gives each word its shortest distance and keeps every edge that enters that distance. Walking back from the end word enumerates all shortest sequences.', time: 'O(N × L × 26) plus output', space: 'O(N × L) for parents plus output' },
  ],
}

function WordLadderVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <WordLadderScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><WordLadderVisualizer /></StoryGuideContext.Provider>
}
