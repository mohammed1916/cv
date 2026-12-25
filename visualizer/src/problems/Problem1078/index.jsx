import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, phases, examples, complexity, inputLabel } from './algorithm'
import { Sequence, Vars } from './SeqKit'

const definition = {
  question: "Given a text and a two-word phrase, return every word that follows the phrase in the text.",
  intuition: "We check each window of three words and repeat until the last full window, collecting the word after each match of the phrase.",
  approaches: [
    { name: "Scan consecutive triples", intuition: "Look at each triple of consecutive words and collect the third word when the first two match the phrase.", time: "O(n)", space: "O(n)" },
  ],
  number: meta.number, phases, parse: parseInput, build: buildTrace, code, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`, complexity, examples,
}

export default function FollowingWords() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const { words, index, window: current, collected, first, second } = step.state
    const pointers = index === null ? {} : { l: index, r: index + 2 }
    const marks = {}
    if (index !== null) for (let k = index; k < index + 3 && k < words.length; k++) marks[k] = 'window'
    if (step.phase === 'collect' && index !== null) marks[index + 2] = 'written'
    return <>
      <Sequence label={`Words; looking for "${first} ${second}" followed by a word`} values={words} pointers={pointers} marks={marks} />
      <Vars vars={{ 'i (window start)': index, 'window': current.length ? current.join(' ') : null, 'collected': collected.length ? collected.join(', ') : '-' }} />
      <output aria-label="Result">{step.phase === 'done' ? `Result: ${run.result.length ? run.result.join(', ') : 'empty'}` : step.message}</output>
    </>
  }} renderReasoning={() => <p>A window of three consecutive words slides through the text. When its first two words are the phrase, the third word is recorded in text order.</p>} />
}
