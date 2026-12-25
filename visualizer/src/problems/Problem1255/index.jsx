import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No word has been decided yet.' },
    { id: 'take', label: 'Use word', description: 'Spend the letters for this word and recurse.' },
    { id: 'skip', label: 'Skip word', description: 'Leave this word out and recurse.' },
    { id: 'record', label: 'Record', description: 'Every word is decided, so compare the score with the best.' },
    { id: 'done', label: 'Complete', description: 'Report the maximum score.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with words, letters and a 26-value score (JSON)',
  url: 'https://leetcode.com/problems/maximum-score-words-formed-by-letters/',
  complexity: 'O(2^w * w * 26) time for w words. The visualization caps the input at 8 words.',
  question: "Find the maximum score of words that can be formed from the given letters, each letter used once.",
  approaches: [
    { name: "Backtracking over word subsets", intuition: "Try including or skipping each word while tracking the letter counts left.", time: "O(2^w x w)", space: "O(26)" },
  ],
  examples: [
    {
      label: 'Tea and tan share a t',
      input: JSON.stringify({ words: ['tea', 'eat', 'tan'], letters: ['t', 'e', 'a', 'a', 'n', 'x'], score: [2, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0] }),
    },
    {
      label: 'Two pairs share a b',
      input: JSON.stringify({ words: ['ab', 'bc', 'ca'], letters: ['a', 'b', 'b', 'c'], score: [1, 2, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }),
    },
    { label: 'Single word', input: '{"words":["a"],"letters":["a"],"score":[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}' },
    { label: 'Equal scores', input: '{"words":["ab","ba"],"letters":["a","b"],"score":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]}' },
    { label: 'Largest limits', input: '{"words":["aaaaaaaa","zzzzzzzz"],"letters":["a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a"],"score":[10,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10]}' },
    { label: 'Long run: 8 words, 20 letters', input: '{"words":["nfko","cu","u","scmke","v","fontid","slx","usz"],"letters":["u","x","f","g","o","q","m","d","w","e","w","m","j","h","p","v","q","b","q","s"],"score":[4,3,9,1,4,0,0,1,7,6,7,10,0,6,4,9,7,10,1,6,3,8,9,2,3,0]}' },
  ],
}

export default function WordScore() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Words" length={run.input.words.length} active={step.index < run.input.words.length ? step.index : -1}
      valueAt={index => run.input.words[index]}
      roleAt={index => (step.chosen.includes(index) ? 'chosen' : index < step.index ? 'skipped' : '')} />
    <output aria-label="Letters left">{`Letters left: ${step.left || '(none)'} · score ${step.total} · best ${step.best}`}</output>
  </>} renderReasoning={() => <>
    <p>Each word is either used or skipped. Using it is allowed only when the remaining letter counts cover every letter of the word.</p>
    <p>There are few enough words that trying both choices for each word, with backtracking on the letter counts, is practical.</p>
  </>} />
}
