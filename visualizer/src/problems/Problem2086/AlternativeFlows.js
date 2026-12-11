// State graph for each alternative, generated from src/problems/Problem2086/alternatives.py by
// scripts/flowchart/derive_flowchart.py (see derivedFlows.json). Nothing here is drawn or valued by hand.
// Regenerate with: python3 scripts/flowchart/derive_flowchart.py src/problems/Problem2086/alternatives.py src/problems/Problem2086/derivedFlows.json
import derived from './derivedFlows.json';

const FUNCTION_FOR = {
  'alt-brute': 'minimumBuckets_brute',
  'alt-padded': 'minimumBuckets_padded',
  'alt-constant': 'minimumBuckets_constant',
  'alt-oneliner': 'minimumBuckets_oneliner',
  'chosen-greedy': 'minimumBuckets_greedy',
};

// "key = value" text for one state, e.g. "house = 3, buckets = 1".
export function formatState(state) {
  if (!state) return '';
  return Object.entries(state).map(([key, value]) => `${key} = ${Array.isArray(value) ? `[${value.join(', ')}]` : JSON.stringify(value)}`).join(', ');
}

// The node's explanation plus the state it was in at its latest visit in the example trace.
function withState(node) {
  const last = node.lastState ? ` Last visit (${node.visitCount} in total): ${formatState(node.lastState)}.` : ' Not reached on this example.';
  return { ...node, plain: `${node.plain ?? ''}${last}` };
}

export const ALTERNATIVE_FLOWS = Object.fromEntries(Object.entries(FUNCTION_FOR).map(([id, name]) => {
  const entry = derived[name];
  return [id, {
    ...entry.flow,
    nodes: entry.flow.nodes.map(withState),
    groups: entry.flow.groups ?? [],
    route: entry.route,
    states: entry.states,
    visits: entry.visits,
    example: entry.example,
    result: entry.result,
    code: entry.code,
  }];
}));
