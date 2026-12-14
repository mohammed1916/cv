// Edge cases for 3987, split by origin. Expected answers come from the solver, not typed in.
// Case shape: { id, title, origin, tag, derivationTrace, inputExample, description, testCriteria }
export const TAGS = ['Exact cover', 'Carry-over', 'Refill count', 'Small k']

export const requirements = [
  { id: 'req-large-demand', title: 'One demand far above k', origin: 'requirements', tag: 'Refill count',
    derivationTrace: 'Requirement: the tank must cover each demand at the moment it arrives → a large demand forces several refills in a row',
    inputExample: '{"demands":[9],"k":2}', description: 'The tank holds 2 units and the demand is 9, so refills are bought one after another, each adding 2 units, until the demand is covered.',
    testCriteria: 'The refills are bought in order 1, 2, 3, and so on until available units reach the demand; the reported cost matches the solver.' },
  { id: 'req-exact-cover', title: 'Free units cover every demand', origin: 'requirements', tag: 'Exact cover',
    derivationTrace: 'Requirement: a refill is needed only when a demand cannot be met → when k covers the demands, nothing is bought',
    inputExample: '{"demands":[3,3],"k":6}', description: 'The starting units cover both demands exactly, so the tank never runs short.',
    testCriteria: 'No refill is bought, so the cost is zero.' },
  { id: 'req-carry-over', title: 'Leftover units carry to the next demand', origin: 'requirements', tag: 'Carry-over',
    derivationTrace: 'Requirement: units not used by one demand stay in the tank → the next demand starts from the leftover amount',
    inputExample: '{"demands":[2,6,1],"k":3}', description: 'The first demand leaves one unit. The second demand needs refills, and the last demand is covered by what remains.',
    testCriteria: 'The leftover from the first demand is counted before any refill is bought for the second.' },
  { id: 'req-k-one', title: 'Refill size of one', origin: 'requirements', tag: 'Small k',
    derivationTrace: 'Requirement: each refill adds only k units → with k = 1 almost every demand needs a new refill',
    inputExample: '{"demands":[1,1,1,1],"k":1}', description: 'Each demand after the first drains the tank, so every demand triggers its own refill and the refill prices keep rising.',
    testCriteria: 'The number of refills equals the number of demands that the tank cannot cover, and each refill price is one more than the last.' },
]

export const strategy = [
  { id: 'strat-early-demand', title: 'Early demand sets the refill count', origin: 'strategy', tag: 'Carry-over',
    derivationTrace: 'Strategy: refills bought for a big early demand also serve later demands → later small demands may need nothing extra',
    inputExample: '{"demands":[8,1,1],"k":4}', description: 'One refill exactly covers the first demand and leaves the tank empty. The next small demand then forces a second refill, and the last demand is served from what that refill left.',
    testCriteria: 'The solver buys refills only when the tank is short at a demand, and the total follows the running tank level.' },
  { id: 'strat-stop-when-covered', title: 'Stop buying once the demand is covered', origin: 'strategy', tag: 'Refill count',
    derivationTrace: 'Strategy: buy one refill at a time and stop as soon as the tank holds enough → buying more would only raise the cost',
    inputExample: '{"demands":[1,40],"k":10}', description: 'The first demand leaves most of the tank full. The second demand needs refills, but the loop stops at the first refill count that covers it.',
    testCriteria: 'The refill loop ends as soon as available units reach the demand, and no extra refill is bought.' },
  { id: 'strat-triangular', title: 'Triangular cost from the refill count', origin: 'strategy', tag: 'Refill count',
    derivationTrace: 'Strategy: the n-th refill costs n, so the total for n refills is the n-th triangular number → the closed form matches the loop',
    inputExample: '{"demands":[11,11],"k":5}', description: 'The total demand decides how many refills are needed. The cost is the sum of the refill prices, which the loop accumulates one refill at a time.',
    testCriteria: 'The total cost equals the sum of 1 through the refill count, as computed by the solver.' },
  { id: 'strat-repeated-small', title: 'Repeated small demands', origin: 'strategy', tag: 'Exact cover',
    derivationTrace: 'Strategy: a demand equal to the tank level empties it → the next demand, even if small, needs a refill',
    inputExample: '{"demands":[2,2,2,2],"k":3}', description: 'The tank alternates between covering a demand and running out, so refills are bought at intervals rather than all at once.',
    testCriteria: 'Refills appear only at the demands where the tank level falls below the demand, and the trace shows each refill price.' },
]
