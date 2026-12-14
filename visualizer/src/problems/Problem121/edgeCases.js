// Edge cases for 121, split by origin. Expected answers are computed by the solver, not typed in.
// Case shape: { id, title, origin, tag, derivationTrace, inputExample, description, testCriteria }
export const TAGS = ['Length', 'Order', 'Flat', 'Lowest', 'New low', 'Dip', 'Falling']

export const requirements = [
  { id: 'req-one-day', title: 'A single day gives no trade', origin: 'requirements', tag: 'Length',
    derivationTrace: 'Requirement: one buy and one later sell → a single day has no later sell, so the profit is 0',
    inputExample: '{"prices":[4]}', description: 'With only one price there is no later day to sell on, so the trace should report zero profit.',
    testCriteria: 'The result is 0 and no buy or sell day is highlighted.' },
  { id: 'req-high-before-low', title: 'A high before a low is not a sale', origin: 'requirements', tag: 'Order',
    derivationTrace: 'Requirement: the sell must come after the buy → an earlier high cannot pair with a later low',
    inputExample: '{"prices":[8,1,6,3]}', description: 'The 8 comes before the 1, so it cannot be the sale for that buy. The best pair is the 1 bought and the 6 sold later.',
    testCriteria: 'The buy day is the 1 and the sell day comes after it.' },
  { id: 'req-flat', title: 'Equal prices make no profit', origin: 'requirements', tag: 'Flat',
    derivationTrace: 'Requirement: profit is sell minus buy → equal prices subtract to 0',
    inputExample: '{"prices":[5,5,5,5]}', description: 'Buying and selling at the same price gains nothing, so the answer is 0 even though a trade is allowed.',
    testCriteria: 'The result is 0.' },
  { id: 'req-falling', title: 'Falling prices give no profit', origin: 'requirements', tag: 'Order',
    derivationTrace: 'Requirement: a sale must exceed its buy → every later day is cheaper than every earlier day',
    inputExample: '{"prices":[9,7,4,2]}', description: 'Each later price is lower than all the earlier ones, so no sale can beat a buy. Doing nothing is the only option.',
    testCriteria: 'The result is 0.' },
]

export const strategy = [
  { id: 'strat-lowest-so-far', title: 'The lowest price so far stays the buy', origin: 'strategy', tag: 'Lowest',
    derivationTrace: 'Strategy: keep the lowest price seen → each day is compared with one stored buy candidate',
    inputExample: '{"prices":[2,6,4,9,3,8]}', description: 'The 2 is the lowest price and stays the buy candidate. Later days only compete as sales, and the peak 9 gives the best sale.',
    testCriteria: 'The buy day is the first 2 and the sell day is the 9.' },
  { id: 'strat-new-low', title: 'A later low does not beat an earlier sale', origin: 'strategy', tag: 'New low',
    derivationTrace: 'Strategy: a new lowest price replaces the buy candidate → the earlier best profit is kept',
    inputExample: '{"prices":[6,5,9,2,4]}', description: 'The buy moves from 6 to 5 on the next day, and the 9 gives the best sale. The later 2 lowers the buy candidate, but its sale of 4 is worse, so the earlier trade is kept.',
    testCriteria: 'The buy day is the 5 and the sell day is the 9.' },
  { id: 'strat-dip', title: 'A dip followed by a rise', origin: 'strategy', tag: 'Dip',
    derivationTrace: 'Strategy: a dip lowers the buy candidate → the rise after the dip is the best sale',
    inputExample: '{"prices":[10,3,4,12]}', description: 'The high 10 at the start is not useful as a buy. Buying at the dip to 3 and selling at the 12 gives the best profit.',
    testCriteria: 'The buy day is the 3 and the sell day is the 12.' },
  { id: 'strat-falling-run', title: 'A falling run keeps the profit at zero', origin: 'strategy', tag: 'Falling',
    derivationTrace: 'Strategy: every day sets a new lowest price → no day is ever a profitable sale',
    inputExample: '{"prices":[6,5,4,3,2]}', description: 'Each day is a new low, so the buy candidate keeps moving down and no sale ever beats it.',
    testCriteria: 'The result is 0.' },
]
