import HistogramBars from '../../components/shared/HistogramBars';
import StackOperationView from '../../components/shared/StackOperationView';

// Unique scene for Problem 84: the histogram with the bar being read and the rectangle being
// measured, next to the stack of bars that can still extend to the right and the best area so far.
// It reads only the frame it is given, so seeking backward needs no history.
export default function LargestRectangleScene({ run, step }) {
  return <div className="lrs-scene">
    <HistogramBars heights={step.heights} step={step} />
    <div className="lrs-state">
      <StackOperationView
        label="stack (start, height), bottom to top"
        items={step.stack.map(entry => `(${entry.start}, ${entry.h})`)}
        popped={step.phase === 'pop' && step.rect
          ? [{ name: 'start', value: step.rect.start }, { name: 'height', value: step.rect.height }]
          : []}
      />
      <p className="lrs-best">best area so far: <strong>{step.best}</strong>{step.area ? ` · this rectangle: ${step.area}` : ''}</p>
      <p className="lrs-message" role="status">{step.message}</p>
    </div>
    <style>{`
      .lrs-scene{display:flex;flex-direction:column;gap:12px}
      .lrs-state{display:flex;flex-direction:column;gap:8px}
      .lrs-best{margin:0;font-size:13px}
      .lrs-message{margin:0;padding:8px 10px;border-radius:6px;border:1px solid #0891b2;font-size:12px}
    `}</style>
  </div>
}
