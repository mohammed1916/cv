import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { code, python, pythonLineMap, phases, parseInput, buildTrace } from './algorithm'

const definition = {
  number: '1165',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'JSON {"keyboard": "26 distinct letters", "word": "lowercase letters"}',
  url: 'https://leetcode.com/problems/single-row-keyboard/description/',
  complexity: 'O(26 + n) time and O(26) space for a word of n letters. The visualization caps the word at 200 letters.',
  question: "Given a keyboard layout where each letter sits at a position, compute the total finger travel for typing a word.",
  approaches: [
    { name: "Position lookup", intuition: "Map each letter to its index, then add the distance between consecutive letters.", time: "O(26 + n)", space: "O(26)" },
  ],
  examples: [
    { label: 'Reversed alphabet', input: '{"keyboard":"zyxwvutsrqponmlkjihgfedcba","word":"abca"}' },
    { label: 'Repeats', input: '{"keyboard":"zyxwvutsrqponmlkjihgfedcba","word":"aaa"}' },
    { label: 'Short hop', input: '{"keyboard":"qwertyuiopasdfghjklzxcvbnm","word":"hello"}' },
    { label: 'Single letter', input: '{"keyboard":"abcdefghijklmnopqrstuvwxyz","word":"a"}' },
    { label: 'Walk back along reversed keyboard', input: '{"keyboard":"zyxwvutsrqponmlkjihgfedcba","word":"zyx"}' },
    { label: 'Alternating letters', input: '{"keyboard":"abcdefghijklmnopqrstuvwxyz","word":"abab"}' },
    { label: 'Long run: 200 letters', input: '{"keyboard":"ufvrapmlyenstwoxczkhgjdibq","word":"quwyrqidjeslgygtwouiegezolrfpnzzopasxiqlfxawwqkvnpilxymzeiagiogasdyzhdptnglwaapzgjdvhrvovvdbnzupqwpouxyjzapmcqurbtcfqlblhtzbpvtbtrwepqyrdentisbblpuqpqaryydrkkrtmphspwqjvqmrhghqffdmsmpdrcizmnnkfssradiu"}' },
  ],
}

export default function SingleRowKeyboardVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => {
        const snap = step.snapshot
        return <>
          <IndexedSequence
            label="Keyboard row"
            length={run.input.keyboard.length}
            active={snap.position}
            valueAt={index => run.input.keyboard[index]}
            roleAt={index => index === snap.from ? 'from' : ''}
          />
          <IndexedSequence
            label="Typed letters"
            length={run.input.word.length}
            active={snap.letterIndex}
            valueAt={index => run.input.word[index]}
            roleAt={() => ''}
          />
        </>
      }}
      renderReasoning={({ step }) => <p>Total travel so far: {step.snapshot.total}</p>}
    />
  )
}
