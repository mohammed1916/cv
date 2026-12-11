import { ALTERNATIVE_FLOWS } from './AlternativeFlows';
import AlternativeVisual from './AlternativeVisuals';
import { scenes } from './learningSteps';
import './AlternativeAccordion.css';

// One approach as an accordion with three sections, in this order:
//   1. Intuition: the data structure or idea and why (text from learningSteps.js scenes).
//   2. Code: the exact function from alternatives.py (exported by scripts/flowchart/derive_flowchart.py).
//   3. State flow: the derived state graph with its traced states and step controls (AlternativeVisuals).
// Native details/summary; sections are independent, so several can be open at once.
export default function AlternativeAccordion({ id, input, title }) {
  const flow = ALTERNATIVE_FLOWS[id];
  if (!flow) return null;
  return <details className="alt-accordion" open>
    <summary className="alt-accordion__summary">{title ?? id}</summary>
    <div className="alt-accordion__body">
      <details className="alt-accordion__section" open>
        <summary>1 · Intuition</summary>
        <p className="alt-accordion__text">{scenes[id]}</p>
      </details>
      <details className="alt-accordion__section" open>
        <summary>2 · Code (alternatives.py)</summary>
        <pre className="alt-accordion__code"><code>{flow.code}</code></pre>
      </details>
      <details className="alt-accordion__section" open>
        <summary>3 · State flow</summary>
        <AlternativeVisual id={id} input={input} />
      </details>
    </div>
  </details>;
}
