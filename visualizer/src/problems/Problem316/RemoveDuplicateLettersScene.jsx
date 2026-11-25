import { StackLane } from '../../components/shared'
import './RemoveDuplicateLettersVisualizer.css'

// Unique scene for Problem 316: the letters with the current index, the monotonic stack,
// and the last-position map that decides whether a pop is safe.
export default function RemoveDuplicateLettersScene({ run, step }) {
  return <div className="remove-duplicate-letters-panel">
    <div className="remove-duplicate-letters-panel-body">
      <div className="remove-duplicate-letters-step-info"><h3>{step.message}</h3></div>
      <div className="remove-duplicate-letters-letters">
        {[...run.input.s].map((char, index) => <b className={index === step.index ? 'active' : ''} key={`${char}-${index}`}>{char}</b>)}
      </div>
      <StackLane title="Lexicographic stack" items={step.stack} dropped={step.dropped} note={`used: {${step.used.join(', ')}}`} />
      <div className="remove-duplicate-letters-last-map">
        {Object.entries(step.last).map(([char, index]) => <span key={char}>{char} → {index}</span>)}
      </div>
    </div>
  </div>
}
