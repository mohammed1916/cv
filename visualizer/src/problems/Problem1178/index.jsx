import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Letter sets', description: 'Group the words by the set of letters they use.' },
    { id: 'puzzle', label: 'Puzzle', description: 'Start counting for the next puzzle.' },
    { id: 'subset', label: 'Subset', description: 'Try one letter set that holds the first letter and some of the other letters.' },
    { id: 'done', label: 'Complete', description: 'Report one count per puzzle.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Words and puzzles (JSON object with words and puzzles arrays)',
  url: 'https://leetcode.com/problems/number-of-valid-words-for-each-puzzle/',
  complexity: 'O(words + puzzles * 2^6) time with one bitmask per word. The visualization caps the input at 12 words and 6 puzzles.',
  intuition: "We count matching words for each subset of each puzzle and repeat until every puzzle has its count.",
  question: "For each puzzle, count the words that contain its first letter and only letters from the puzzle.",
  approaches: [
    { name: "Letter bitmask subsets", intuition: "Store each word as a letter bitmask, then enumerate the subsets of each puzzle that include its first letter.", time: "O(W + P x 2^7)", space: "O(W + 2^26 sparse)" },
  ],
  examples: [
    { label: 'Small word bank', input: '{"words":["abcd","bcde","dcba","eeee","aceg"],"puzzles":["abcdefg","aceghik"]}' },
    { label: 'Missing first letter', input: '{"words":["bcd","abc"],"puzzles":["abcdefg"]}' },
    { label: 'Word fits one puzzle', input: '{"words":["abc"],"puzzles":["abcdefg"]}' },
    { label: 'Missing first letter gives zero', input: '{"words":["bcd"],"puzzles":["abcdefg"]}' },
    { label: 'Repeated letters in one word', input: '{"words":["a","aa","aaa"],"puzzles":["abcdefg"]}' },
    { label: 'Long run: 12 words, 6 puzzles', input: '{"words":["xuwoiphh","ekbae","hdueb","glypmc","uctvbmrm","nejrj","okqmt","pkimlwpd","x","g","g","retnusju"],"puzzles":["wxtdckn","vunotzk","xhwvain","tsdrcny","bcwuozv","hvzncft"]}' },
  ],
}

export default function ValidWordsForPuzzles() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Puzzles" length={run.puzzles.length} active={step.puzzle}
      valueAt={index => run.puzzles[index]}
      roleAt={index => (index < step.answer.length ? `count ${step.answer[index]}` : '')} />
    <output aria-label="Status">{step.message}</output>
  </>} renderReasoning={() => <>
    <p>A word is valid for a puzzle when it contains the puzzle's first letter and uses only letters from the puzzle.</p>
    <p>The other six letters of a puzzle give 64 subsets. Adding the first letter to each subset gives every letter set a valid word can have, so one lookup per subset counts them all.</p>
  </>} />
}
