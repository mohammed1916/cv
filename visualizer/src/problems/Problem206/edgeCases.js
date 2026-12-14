// Edge cases for 206, split by origin. Expected answers are computed by the solver, not typed in.
// Case shape: { id, title, origin, tag, derivationTrace, inputExample, description, testCriteria }
export const TAGS = ['Empty', 'Single', 'Duplicates', 'Sign', 'Links']

const REQUIREMENT_CASES = [
  { id: 'req-empty', title: 'An empty list has no head', origin: 'requirements', tag: 'Empty',
    derivationTrace: 'Requirement: the head may be None → the loop never runs and prev stays None',
    inputExample: '[]', description: 'There is no node to rewire, so the loop test fails on the first check and the result is the empty list.',
    testCriteria: 'The result is the empty list and the loop body never runs.' },
  { id: 'req-single', title: 'A single node stays as it is', origin: 'requirements', tag: 'Single',
    derivationTrace: 'Requirement: one node has no other node to point to → its next becomes None, which it already was',
    inputExample: '[9]', description: 'The only node is rewired to None, then becomes prev and the new head. Nothing else changes.',
    testCriteria: 'The result has the same single value and the loop runs exactly once.' },
  { id: 'req-duplicates', title: 'Equal values are different nodes', origin: 'requirements', tag: 'Duplicates',
    derivationTrace: 'Requirement: nodes are identified by position, not value → rewiring follows the links, never value comparisons',
    inputExample: '[5,5,3,5]', description: 'Each node is reversed by its link, so the repeated 5 values keep their own places in the reversed order.',
    testCriteria: 'The reversed values match the input read from the end, with every repeated value kept.' },
  { id: 'req-negatives', title: 'Negative and extreme values reverse like any others', origin: 'requirements', tag: 'Sign',
    derivationTrace: 'Requirement: values are data only → sign and size never change the pointer moves',
    inputExample: '[-3,0,-1000,1000]', description: 'The values are never compared, so the signs and the bounds do not affect which pointer moves.',
    testCriteria: 'The result is the input values in reverse order, with no value altered.' },
]

const STRATEGY_CASES = [
  { id: 'strat-save-next', title: 'Save next before rewiring', origin: 'strategy', tag: 'Links',
    derivationTrace: 'Strategy: rewiring overwrites curr.next → copy the old next into nxt first',
    inputExample: '[3,1,4]', description: 'Before node 1 is pointed backwards, its old next (node 4) is saved, so the rest of the chain is still reachable.',
    testCriteria: 'The saved node is the one that follows the node being rewired.' },
  { id: 'strat-one-pass', title: 'One pass over the chain', origin: 'strategy', tag: 'Links',
    derivationTrace: 'Strategy: each node is rewired exactly once → a single walk is enough',
    inputExample: '[30,-2,11,4,9,-7,16,0]', description: 'The loop advances curr once per node, so the number of rewires equals the number of nodes.',
    testCriteria: 'Every node is rewired once and the reversed order is complete.' },
  { id: 'strat-prev-answer', title: 'prev is the answer at the end', origin: 'strategy', tag: 'Links',
    derivationTrace: 'Strategy: when curr is None, prev holds the last node rewired → prev is the new head',
    inputExample: '[21,8]', description: 'After both nodes are rewired, curr is None and prev points at the second node, which is now first.',
    testCriteria: 'The returned head is the last input node.' },
  { id: 'strat-loop-test', title: 'The loop tests the node, not its value', origin: 'strategy', tag: 'Duplicates',
    derivationTrace: 'Strategy: the loop condition is curr being a node → repeated zero values do not end the loop early',
    inputExample: '[0,0,0]', description: 'Every node has value 0, yet the loop still continues until curr is None, so all three nodes are visited.',
    testCriteria: 'All three nodes are rewired even though every value is the same.' },
]

export const requirements = REQUIREMENT_CASES
export const strategy = STRATEGY_CASES
