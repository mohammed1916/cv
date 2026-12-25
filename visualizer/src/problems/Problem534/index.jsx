import OverviewVisual from './OverviewVisual';
import authoredExamples0 from '../../config/examples/collection--534.js';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/activityAndBonusBatch.js';
import edgeCaseData from './edgeCaseData.json';

const definition = { ...definitions[534], examples: authoredExamples0 };

// The family's own picture (renderSequenceVisual) is drawn at each recorded frame; the guided stages supply the rest.
const renderVisual = ({ step }) => renderSequenceVisual(step, definition);

// Edge cases whose example input parses with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderSequenceVisual(run.frames.at(-1), definition),
}

export default function Problem534Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Sort each player timeline and keep a running total. The total for a date is the sum of every earlier score, and days without activity add nothing."}</p></>} />
}
