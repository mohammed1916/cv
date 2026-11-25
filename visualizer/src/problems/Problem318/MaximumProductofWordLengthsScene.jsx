import { BitmaskLane } from '../../components/shared'
import PointerRail from '../../components/shared/PointerRail'
import './MaximumProductofWordLengthsVisualizer.css'

function letters(word) { return [...new Set(word)].sort().join('') }

// Unique scene for Problem 318: each word as its letter set, the pair being compared, and the best product.
export default function MaximumProductofWordLengthsScene({ run, step }) {
  const words = run.input.words
  const pair = step.pair
  return <div className="maximum-productof-word-lengths-viz">
    <div className="maximum-productof-word-lengths-step-info"><h3>{step.message}</h3></div>
    <BitmaskLane
      entries={words.map(word => ({ label: word, letters: step.masks.length ? letters(word) : '' }))}
      active={step.activeWord === null || step.activeWord === undefined ? [] : [step.activeWord]}
      pair={pair}
      overlap={Boolean(step.overlap)}
    />
    {pair && <PointerRail title="Pair scan pointers" values={words} pointers={[{ id: 'i', label: 'i', index: pair[0], tone: 'primary' }, { id: 'j', label: 'j', index: pair[1], tone: 'warning' }]} note="Compare only pairs i < j." />}
    {pair && <div className={`maximum-productof-word-lengths-pair ${step.overlap ? 'overlap' : 'disjoint'}`}><span>Pair</span><code>{words[pair[0]]} × {words[pair[1]]} = {step.product}</code><span>{step.overlap ? 'shared letters' : 'disjoint'}</span></div>}
    <div className="maximum-productof-word-lengths-best"><span>best product</span><strong>{step.best}</strong></div>
  </div>
}
