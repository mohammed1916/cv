import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import authoredExamples0 from '../../config/examples/local--3913.js';

import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, pythonLineMap } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3913',
  phases: [
    { id: 'start', label: 'Input', description: 'Initialize vowel counts and fixed consonant slots.' },
    { id: 'count', label: 'Scan / count', description: 'Scan each character and count vowels.' },
    { id: 'rank', label: 'Rank', description: 'Sort groups by frequency, then first occurrence.' },
    { id: 'write', label: 'Place', description: 'Write ranked vowels into the original vowel slots.' },
    { id: 'done', label: 'Complete', description: 'Return the rearranged string.' },
  ],
  parse: parseInput, build: buildTrace, code, python, pythonLineMap, inputLabel: 'String s (JSON)',
  url: 'https://leetcode.com/problems/sort-vowels-by-frequency/',
  complexity: 'O(n) time and O(n) space. Only five vowel kinds need ranking. Every execution step is retained; long sequences are paged.',
  question: "Reorder only the vowels of a string so that more frequent vowels come first, breaking ties by first occurrence, while consonants stay put.",
  approaches: [
    { name: "Count, rank, then refill", intuition: "Count each vowel kind, rank by frequency and first position, and place the vowels into the original vowel slots.", time: "O(n)", space: "O(n)" },
  ],
  examples: authoredExamples0,
}
const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Original characters" length={run.input.length} active={step.index} valueAt={i => run.input[i]} roleAt={i => run.ordinal[i] >= 0 ? 'vowel' : 'fixed'} />
    <IndexedSequence label="Vowel placement" length={run.input.length} active={step.index}
      valueAt={i => run.ordinal[i] >= 0 && run.ordinal[i] < step.placed ? run.result[i] : run.input[i]}
      roleAt={i => run.ordinal[i] < 0 ? 'fixed' : run.ordinal[i] < step.placed ? 'written' : 'pending'} />
    {step.phase === 'done' && <output aria-label="Result">{run.result}</output>}
  </>

const renderReasoning = ({ run, step }) => <>
    <table><caption>Vowel counts {step.phase === 'count' ? 'so far' : ''}</caption><thead><tr><th>Vowel</th><th>Count</th><th>First index</th></tr></thead>
      <tbody>{[...'aeiou'].map((v, i) => <tr key={v}><th>{v}</th><td>{step.counts[i]}</td><td>{step.counts[i] ? run.first[i] : 'not seen'}</td></tr>)}</tbody></table>
    {['rank', 'write', 'done'].includes(step.phase) && <p>Ranked groups: {run.order.join(' → ') || 'none'}.</p>}
    <p>Only vowel positions can change. Equal-frequency groups keep their first-occurrence order.</p>
  </>

export default function SortVowelsByFrequency() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} />
}
