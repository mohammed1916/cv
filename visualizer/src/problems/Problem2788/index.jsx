import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
  {
    "id": "setup",
    "label": "Setup",
    "description": "Start with an empty result."
  },
  {
    "id": "word",
    "label": "Word",
    "description": "Take the next word."
  },
  {
    "id": "part",
    "label": "Piece",
    "description": "Read one piece of the split word."
  },
  {
    "id": "keep",
    "label": "Keep",
    "description": "Keep a non-empty piece."
  },
  {
    "id": "done",
    "label": "Result",
    "description": "Report the pieces in order."
  }
],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: "Object with words and separator (JSON), e.g. {\"words\":[\"one.two\"],\"separator\":\".\"}",
  url: "https://leetcode.com/problems/split-strings-by-separator/",
  complexity: "O(total length of words) time. The visualization caps input at 20 words of up to 30 characters.",
  question: "Split each word on a separator character and collect every nonempty piece in order.",
  approaches: [
    { name: "Split and filter", intuition: "Split each word, skip empty parts, and append the rest.", time: "O(total length)", space: "O(total length)" },
    { name: "Manual scan", intuition: "Walk each character and emit a piece whenever the separator is hit and the buffer is nonempty.", time: "O(total length)", space: "O(total length)" },
  ],
  examples: [
  {
    "label": "Example 1",
    "input": "{\"words\":[\"alpha-beta\",\"-gamma--\",\"delta\"],\"separator\":\"-\"}"
  },
  {
    "label": "Example 2",
    "input": "{\"words\":[\"x||y\",\"|\"],\"separator\":\"|\"}"
  },
    { label: 'Single word', input: '{"words":["solo"],"separator":"-"}' },
    { label: 'Empty words keep separators', input: '{"words":["","x",""],"separator":"-"}' },
    { label: 'Boundary: 20 words of 30 characters', input: '{"words":["abcdefghijklmnopqrstuvwxyzabcd","hijklmnopqrstuvwxyzabcdefghijk","opqrstuvwxyzabcdefghijklmnopqr","vwxyzabcdefghijklmnopqrstuvwxy","cdefghijklmnopqrstuvwxyzabcdef","jklmnopqrstuvwxyzabcdefghijklm","qrstuvwxyzabcdefghijklmnopqrst","xyzabcdefghijklmnopqrstuvwxyza","efghijklmnopqrstuvwxyzabcdefgh","lmnopqrstuvwxyzabcdefghijklmno","stuvwxyzabcdefghijklmnopqrstuv","zabcdefghijklmnopqrstuvwxyzabc","ghijklmnopqrstuvwxyzabcdefghij","nopqrstuvwxyzabcdefghijklmnopq","uvwxyzabcdefghijklmnopqrstuvwx","bcdefghijklmnopqrstuvwxyzabcde","ijklmnopqrstuvwxyzabcdefghijkl","pqrstuvwxyzabcdefghijklmnopqrs","wxyzabcdefghijklmnopqrstuvwxyz","defghijklmnopqrstuvwxyzabcdefg"],"separator":"+"}' },
    { label: 'Long run: 20 words', input: '{"words":["ybrezxtl","genfkpqv","wyinvzox","fbeopklz","vwaoacij","dyvplmyl","utrpxxvv","cvnqipsw","sqjqtzqy","btezmkfi","rnazycck","zqwajmam","pksaufxw","ynnbfpuy","oijbrzki","wkfccshj","nfbkvcel","vhwlhncv","lcslsfzx","ufomdpoz"],"separator":"_"}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Words" length={run.input.words.length} valueAt={i => run.input.words[i]} active={step.word}
      roleAt={i => (i === step.word ? 'window' : '')} />
    <output aria-label="Result">{`Result: [${step.result.map(s => `"${s}"`).join(', ')}]`}</output>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SplitStringsBySeparatorVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message}</p>} />
}
