// Edge cases for 3989, split by origin. Expected answers come from the solver, not typed in.
// Case shape: { id, title, origin, tag, derivationTrace, inputExample, description, testCriteria }
export const TAGS = ['Limit', 'Rows', 'Order', 'Single']

export const requirements = [
  { id: 'req-limit-inclusive', title: 'A gap equal to the limit is allowed', origin: 'requirements', tag: 'Limit',
    derivationTrace: 'Requirement: each row differs by at most limit → a gap equal to limit still passes',
    inputExample: '{"grid":[[1,4],[3,2]],"limit":3}',
    description: 'The two rows differ by 3 and by 1 between the two columns. Since the limit is 3, a gap of exactly 3 is allowed, so both columns can be kept together.',
    testCriteria: 'The pair is kept because the largest gap equals the limit.' },
  { id: 'req-row-blocks', title: 'One bad row blocks a pair', origin: 'requirements', tag: 'Rows',
    derivationTrace: 'Requirement: the check applies to every row → a single failing row rejects the pair',
    inputExample: '{"grid":[[1,2,3],[1,9,3]],"limit":2}',
    description: 'The first and third columns agree within the limit in both rows, but the middle column jumps by 7 in the second row, so it cannot sit next to either neighbour.',
    testCriteria: 'The middle column is left out, and the outer columns form the chain.' },
  { id: 'req-single-column', title: 'A single column is always kept', origin: 'requirements', tag: 'Single',
    derivationTrace: 'Requirement: a chain of one column has no pairs to test → it is always valid',
    inputExample: '{"grid":[[-7],[12]],"limit":0}',
    description: 'There is one column and two rows. The rows are far apart, but no pair of columns exists to compare, so the single column is still a valid answer.',
    testCriteria: 'The result is the length of the one-column chain, with no pair test changing it.' },
  { id: 'req-skip-column', title: 'A column can be skipped', origin: 'requirements', tag: 'Order',
    derivationTrace: 'Requirement: kept columns keep their order and only neighbours in the kept list are compared → an unhelpful column can be dropped',
    inputExample: '{"grid":[[1,50,2],[1,0,2]],"limit":1}',
    description: 'The middle column is far from both outer columns. Keeping the outer two columns skips it, and their neighbouring gap stays within the limit.',
    testCriteria: 'The middle column is not in the kept chain.' },
]

export const strategy = [
  { id: 'strat-tie-at-zero', title: 'Identical columns at limit zero', origin: 'strategy', tag: 'Limit',
    derivationTrace: 'Strategy: a limit of zero keeps only exact matches → identical neighbouring columns chain together',
    inputExample: '{"grid":[[2,2,2,2],[5,5,5,5]],"limit":0}',
    description: 'Every column is the same, so every neighbouring pair has a gap of zero in both rows. The chain can take every column.',
    testCriteria: 'The chain includes every column.' },
  { id: 'strat-late-start', title: 'The best chain starts after a bad column', origin: 'strategy', tag: 'Order',
    derivationTrace: 'Strategy: the best chain may start at any column → the first column can be a poor start',
    inputExample: '{"grid":[[10,0,1,2],[10,0,1,2]],"limit":1}',
    description: 'The first column is far from all others, so it starts no useful chain. The three columns after it differ by one step each, so they form the best chain.',
    testCriteria: 'The best chain starts at the second column, not the first.' },
  { id: 'strat-two-chains', title: 'Two short chains compete', origin: 'strategy', tag: 'Limit',
    derivationTrace: 'Strategy: keep the longest chain over all columns → two equal-looking chains must both be compared',
    inputExample: '{"grid":[[1,10,2,11],[1,10,2,11]],"limit":1}',
    description: 'The even-position columns form one chain and the odd-position columns form another. Neither chain can absorb the other, so the answer is the longer of the two.',
    testCriteria: 'The result is the length of the longer chain, not their sum.' },
  { id: 'strat-every-row', title: 'Every row must pass for every neighbour', origin: 'strategy', tag: 'Rows',
    derivationTrace: 'Strategy: a pair is tested on all rows → a column that fits one row can still fail another',
    inputExample: '{"grid":[[0,1,2,3,4,5],[0,2,4,6,8,10],[0,0,0,0,0,0]],"limit":2}',
    description: 'Adjacent columns stay within the limit in every row. Columns two apart break the limit in the second row, so only neighbours chain together.',
    testCriteria: 'The whole grid is kept, since every neighbouring pair passes on every row.' },
]
