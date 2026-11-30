// Strobogrammatic Number II: build the number from the centre outward, one mirrored pair per layer.
// Odd lengths start from a centre digit (0, 1 or 8); even lengths start from an empty centre.
// The outermost layer may not start with 0 (unless the whole number is the single digit 0).

// Digit pairs that sit at mirror positions: the left digit, the right digit after rotation.
export const PAIRS = [['0', '0'], ['1', '1'], ['6', '9'], ['8', '8'], ['9', '6']]

// Visual limit (labelled): the step-by-step trace covers lengths up to this value. The solver
// below runs for any length in the official range.
export const MAX_VISUAL_DIGITS = 6

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the starting layer: centre digits for odd lengths, an empty centre for even lengths.' },
  { id: 'layer', label: 'Next layer', description: 'Start wrapping every string in the current layer with one more mirrored pair.' },
  { id: 'wrap', label: 'Add pair', description: 'Wrap the string with a mirrored pair and keep it in the next layer.' },
  { id: 'skip', label: 'Reject leading zero', description: 'The outermost pair would start with 0, which is not allowed for a number of this length.' },
  { id: 'done', label: 'Return', description: 'Every layer is built; the last layer is the answer.' },
]

// Unverified against the official statement (not in local-reference): 1 <= n <= 14.
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^[0-9]+$/.test(trimmed)) throw new Error('Enter n as a whole number.')
  const n = Number(trimmed)
  if (n < 1 || n > 14) throw new Error('n must be between 1 and 14 (unverified official bound).')
  return n
}

// Solver without tracing: returns every strobogrammatic string of length n.
export function findStrobogrammatic(n) {
  const half = Math.floor(n / 2)
  let layer = n % 2 === 1 ? ['0', '1', '8'] : ['']
  for (let k = 1; k <= half; k++) {
    const final = k === half
    const next = []
    for (const s of layer) {
      for (const [a, b] of PAIRS) {
        if (final && n > 1 && a === '0') continue
        next.push(a + s + b)
      }
    }
    layer = next
  }
  return layer
}

export function buildTrace(n) {
  if (n > MAX_VISUAL_DIGITS) {
    throw new Error(`Visual limit: the step view covers n up to ${MAX_VISUAL_DIGITS}. The solver findStrobogrammatic handles every n up to 14.`)
  }
  const half = Math.floor(n / 2)
  const frames = []
  let layer = n % 2 === 1 ? ['0', '1', '8'] : ['']
  let next = []
  let k = 0
  // Each frame is a complete snapshot: copies of the input layer and of the layer built so far.
  const emit = fields => frames.push({
    n,
    half,
    k,
    candidate: null,
    skipped: false,
    result: null,
    ...fields,
    layer: [...layer],
    next: [...next],
  })

  emit({
    phase: 'init',
    activeLine: 3,
    why: n % 2 === 1
      ? `We do this step and repeat it until all ${half} pairs are added around the centre. Odd length ${n} has one centre digit, so the starting strings are 0, 1 and 8.`
      : `We do this step and repeat it until all ${half} pairs are added around the centre. Even length ${n} has no centre digit, so the starting string is empty.`,
    message: n % 2 === 1
      ? `Odd length ${n}: start from the centre digits 0, 1 and 8.`
      : `Even length ${n}: start from an empty centre and add ${half} pairs.`,
  })

  for (k = 1; k <= half; k++) {
    const final = k === half
    next = []
    emit({ phase: 'layer', activeLine: 4, why: `Layer ${k} wraps every string from the layer before it with one mirrored pair. ${final ? `This is the outermost layer, so its outer digit cannot be 0.` : `Inner layers may start with 0 because the outer layers still fix the number's first digit.`}`,
      compare: { left: { label: 'Layer', value: k }, right: { label: 'Outermost layer', value: half }, op: '=', verdict: final ? 'Equal, so the outer-digit rule applies.' : 'Not equal, so the outer-digit rule does not apply yet.' },
      message: `Wrap layer ${k} of ${half}${final ? ' (outermost: no leading 0)' : ''}.` })
    for (const s of layer) {
      for (const [a, b] of PAIRS) {
        const candidate = a + s + b
        if (final && n > 1 && a === '0') {
          emit({ phase: 'skip', activeLine: 7, candidate, skipped: true,
            why: `The outer digit of the pair is ${a}. Placed first, it would give '${candidate}' a leading zero, so this pair is rejected for a length-${n} number.`,
            compare: { left: { label: 'Outer digit', value: a }, right: { label: 'Forbidden leading digit', value: '0' }, op: '=', verdict: 'Equal, so the pair is skipped.' },
            message: `'${candidate}' would start with 0: skipped.` })
          continue
        }
        next.push(candidate)
        emit({ phase: 'wrap', activeLine: 8, candidate,
          why: `Put the pair (${a}, ${b}) around '${s}'. The mirror of ${a} is ${b}, so the new string '${candidate}' still reads the same after a turn.`,
          compare: { left: { label: 'Outer digit', value: a }, right: { label: 'Forbidden leading digit', value: '0' }, op: '≠', verdict: 'Not equal, so the pair is kept.' },
          message: `Wrap '${s}' with the pair (${a}, ${b}) to get '${candidate}'.` })
      }
    }
    layer = next
  }

  k = half
  emit({ phase: 'done', activeLine: 10, result: [...layer],
    why: `The loop stops here because all ${half} layers are built. The last layer holds the ${layer.length} strobogrammatic number(s) of length ${n}.`,
    message: `Return ${layer.length} number(s).` })
  return { input: n, result: layer, frames }
}

export const code = [
  'FUNCTION findStrobogrammatic(n)',
  '  pairs ← [(0,0), (1,1), (6,9), (8,8), (9,6)]',
  '  layer ← centre digits [0,1,8] if n is odd, else [""]',
  '  FOR k ← 1 TO floor(n / 2)',
  '    next ← empty list',
  '    FOR EACH s IN layer, FOR EACH (a, b) IN pairs',
  '      IF k = floor(n/2) AND n > 1 AND a = 0 THEN skip',
  '      ELSE APPEND a + s + b TO next',
  '    layer ← next',
  '  RETURN layer',
]

export const python = `def find_strobogrammatic(n):
    pairs = [('0', '0'), ('1', '1'), ('6', '9'), ('8', '8'), ('9', '6')]
    layer = ['0', '1', '8'] if n % 2 else ['']
    for k in range(1, n // 2 + 1):
        final = k == n // 2
        nxt = []
        for s in layer:
            for a, b in pairs:
                if final and n > 1 and a == '0':
                    continue
                nxt.append(a + s + b)
        layer = nxt
    return layer`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 9, 8: 11, 9: 12, 10: 13 }
