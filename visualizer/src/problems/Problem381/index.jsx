import authoredExamples0 from '../../config/examples/collection--381.js';

import SequenceGuidedWorkspace from '../families/sequenceStories/SequenceGuidedWorkspace';
import { definitions } from '../families/collectionStories/definitionGroups/earlyCanonicalBatch.js';

const definition = { ...definitions[381], examples: authoredExamples0 };
function Visualizer() { return <SequenceGuidedWorkspace definition={definition} />; }
export default Visualizer;
