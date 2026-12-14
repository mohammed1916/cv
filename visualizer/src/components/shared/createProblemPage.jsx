import GuidedProblemWorkspace from './GuidedProblemWorkspace';
import { LANGUAGES, solutionFor } from './solutionLanguages';

// The one way to build a problem page. A problem supplies its data (definition, template, visuals, alternatives,
// edge cases, solutions) and gets the guided pipeline, the interactive view and the bridges from the shared workspace.
// Adding an alternative or a language means editing the problem's data, never its page wiring.
//
// Checked when the page is built (development only), so a bad problem fails at its own page, not later:
//   - definition.number is set (the Template stage compares by number);
//   - a template is given (the Similar, Template and Patterns stages need it);
//   - solutions, when given, has a Python entry (the reference language every other language is checked against).
export default function createProblemPage({ definition, template, renderVisual, renderReasoning, alternatives, edgeCases, renderOverview, solutions }) {
  if (import.meta.env?.DEV) {
    const problem = definition?.number ?? '(no number)';
    if (definition?.number === undefined) console.warn(`createProblemPage: problem ${problem} has no definition.number`);
    if (!template) console.warn(`createProblemPage: problem ${problem} has no template`);
    if (solutions && solutionFor(solutions, 'python') === null) console.warn(`createProblemPage: problem ${problem} has solutions but no python entry`);
  }
  return function ProblemPage() {
    return <GuidedProblemWorkspace definition={definition} template={template} alternatives={alternatives}
      edgeCases={edgeCases} renderOverview={renderOverview} renderVisual={renderVisual} renderReasoning={renderReasoning} />;
  };
}

// The languages a solutions object covers, for checks and listings. Returns ids in LANGUAGES order.
export function coveredLanguages(solutions = {}) {
  return LANGUAGES.map(language => language.id).filter(id => solutionFor(solutions, id) !== null);
}
