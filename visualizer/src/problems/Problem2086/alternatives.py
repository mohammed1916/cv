# Single source for the 2086 solutions. scripts/flowchart/derive_flowchart.py reads this file:
# it builds each function's flowchart from the code and traces the route on EXAMPLES.

def minimumBuckets_brute(hamsters):
    n = len(hamsters)
    best = -1
    for mask in range(1 << n):
        chosen = [i for i in range(n) if mask >> i & 1]
        if any(hamsters[i] != '.' for i in chosen):
            continue
        fed = all(hamsters[i] != 'H' or (i - 1 in chosen) or (i + 1 in chosen) for i in range(n))
        if fed and (best < 0 or len(chosen) < best):
            best = len(chosen)
    return best


def minimumBuckets_padded(hamsters):
    if 'HHH' in 'H' + hamsters + 'H':
        return -1
    return hamsters.count('H') - hamsters.count('H.H')


def minimumBuckets_constant(hamsters):
    if 'HHH' in hamsters or hamsters[:2] in 'HH' or hamsters[-2:] in 'HH':
        return -1
    return hamsters.count('H') - hamsters.count('H.H')


def minimumBuckets_oneliner(hamsters):
    return -1 if 'HHH' in 'H' + hamsters + 'H' else hamsters.count('H') - hamsters.count('H.H')


def minimumBuckets_greedy(hamsters):
    total = len(hamsters)
    house = buckets = 0
    while house < total:
        if hamsters[house] == 'H':
            if house + 1 < total and hamsters[house + 1] == '.':
                buckets += 1
                house += 2
            elif house - 1 >= 0 and hamsters[house - 1] == '.':
                buckets += 1
            else:
                return -1
        house += 1
    return buckets


# The input each function's route is traced on.
EXAMPLES = {
    'minimumBuckets_brute': 'H.H.',
    'minimumBuckets_padded': 'H.H.H',
    'minimumBuckets_constant': 'H.H.H',
    'minimumBuckets_oneliner': 'H.H.H',
    'minimumBuckets_greedy': 'H.H.H',
}
