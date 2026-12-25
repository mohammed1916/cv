import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Split', description: 'Split the sentence into words.' },
    { id: 'classify', label: 'Vowel check', description: 'Look at the first letter of the word.' },
    { id: 'rotate', label: 'Rotate', description: 'Move a leading consonant to the end.' },
    { id: 'append', label: 'Append', description: 'Add "ma" and one "a" per word position.' },
    { id: 'done', label: 'Complete', description: 'Join the transformed words.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Sentence (JSON string)',
  url: 'https://leetcode.com/problems/goat-latin/',
  complexity: 'O(n^2) time and space in the worst case, because the i-th word receives i trailing a letters.',
  question: "Convert a sentence to Goat Latin: vowel-initial words get ma appended, consonant-initial words move their first letter to the end, and each word gets a run of a letters by position.",
  intuition: "We rewrite each word by its first letter, add the a-suffix for its position, and repeat for every word until the sentence is done.",
  approaches: [
    { name: "Single pass rewrite", intuition: "Rewrite each word according to its first letter and add the a-suffix for its index.", time: "O(total length)", space: "O(total length)" },
  ],
  examples: [
    { label: 'Apples and oranges', input: '"Apples and oranges"' },
    { label: 'Consonant-start words', input: '"Quick river ice"' },
    { label: 'One word', input: '"a"' },
    { label: 'Single letter word', input: '"a"' },
    { label: 'Repeated words get more a letters', input: '"Eat eat"' },
    { label: 'Longest allowed (150 characters)', input: '"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC"' },
    { label: 'Long run: 30 words', input: '"apple sky Ice tree Ice dog tree apple Ice dog Ice sky sky dog dog apple apple tree Goat tree apple tree dog tree Ice sky tree tree sky"' },
  ],
}
export default function GoatLatin() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Words" length={run.words.length} active={step.index} valueAt={i => run.words[i]} />
    <IndexedSequence label="Transformed words" length={step.out.length} active={-1} valueAt={i => step.out[i]} />
    <output aria-label="Current word">{step.word ? `${step.word} becomes ${step.current}` : 'No word in progress'}</output>
  </>} renderReasoning={({ step }) => <>
    <p>Vowel test is case-insensitive and looks only at the first letter. Only consonant-led words are rotated.</p>
    <p>The suffix "ma" is constant; the number of trailing a letters equals the 1-based word position{step.index >= 0 ? `, here ${step.index + 1}` : ''}.</p>
  </>} />
}
