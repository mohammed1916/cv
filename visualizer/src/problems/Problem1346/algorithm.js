export const phases = [
  { id: 'start', label: 'Start', description: 'Scan left to right, remembering the values already seen.' },
  { id: 'check', label: 'Check against seen', description: 'For the current value x, look for an earlier value equal to 2x, or an earlier value equal to x / 2.' },
  { id: 'found', label: 'Pair found', description: 'An earlier value and this value form a pair where one is double the other.' },
  { id: 'remember', label: 'Remember', description: 'No pair yet; add x to the seen set and continue.' },
  { id: 'done', label: 'Complete', description: 'Return whether a pair was found.' },
]

export const examples = [
  { label: 'Double present', input: '[10,2,5,3]' },
  { label: 'Halves only', input: '[3,1,7,11]' },
  { label: 'Zero pair', input: '[0,0]' },
    { label: "Two extreme values", input: "[-1000,1000]" },
    { label: "Equal values", input: "[5,5,5,5]" },
    { label: "500 values, alternating extremes", input: "[1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000]" },
    { label: "Long run: 500 random values", input: "[3,643,913,-548,781,869,-890,-403,-925,599,492,-201,352,559,971,929,-804,256,247,113,-401,976,650,302,340,-761,-861,-868,-407,-370,-1,517,726,635,-579,299,-177,368,441,-991,-569,-124,707,-76,-632,-912,-790,558,939,-425,508,16,-591,425,601,-332,981,143,-794,633,990,-646,693,896,-164,423,952,63,-53,-937,-924,-294,768,-17,102,-401,-195,-91,813,520,-254,501,75,-707,817,-120,229,289,411,328,-681,-188,-55,-654,-69,450,393,177,-383,-975,-254,-55,333,579,-707,-612,752,-483,-90,931,-87,-188,-696,625,-230,-724,817,928,292,762,382,261,502,-378,-440,-543,-613,-608,-404,-550,-847,-872,131,-346,691,684,325,-904,-913,660,311,21,508,-865,320,330,137,-427,-470,207,71,545,578,-846,59,895,888,613,-153,570,-217,-63,329,471,945,470,776,551,-135,549,-827,-211,748,-198,508,988,-784,695,-702,-41,215,-772,-396,-941,928,486,-101,144,-902,-299,385,435,575,697,-339,-685,336,-642,-697,-353,-109,989,-501,425,-332,-671,-415,234,265,582,-602,724,-202,527,-437,452,-453,268,-668,-595,-387,762,338,673,925,-773,-573,367,-122,169,-923,537,744,-278,-499,-996,-140,516,182,-506,439,-125,728,-996,595,-43,517,-781,-711,-445,224,569,-464,878,-841,404,81,351,-54,-748,879,-657,-350,-779,-342,861,791,-553,-993,-822,-776,-888,-980,662,-118,835,411,-264,799,-196,159,211,-827,990,-934,-497,3,-44,299,-656,-558,-299,662,604,464,-664,-956,827,486,444,-785,-46,-204,739,619,-780,-12,423,148,-304,-386,694,643,216,-588,-769,172,153,-141,275,535,9,741,737,-669,688,-181,-677,139,564,-443,627,-959,-398,654,752,-581,-870,353,950,-394,-459,-953,-238,354,-657,695,-582,278,-964,483,-235,788,-709,230,-547,-614,894,-158,-325,820,-736,541,-604,138,356,-286,857,-868,396,-721,-505,-194,-988,-125,395,-447,-187,-578,708,867,-630,445,-442,887,188,-675,553,-218,-596,401,633,515,158,620,101,596,-517,-191,-363,994,-269,-932,800,147,-957,700,-217,377,-127,627,808,-86,373,129,580,715,-246,112,-179,876,203,-27,517,944,-74,472,-46,-326,-371,-580,703,-725,905,467,126,-600,-513,682,-928,-765,-841,-976,-934,-57,-908,-195,-413,-443,-406,552,-954,553,142,298,-779,-629,838,630,-430,992,-812,-409,819,801,-505,36,999,-296,812,-445,621,-570,-742,-261,-594,634,85,106,-899,-202,-259,848,77,921,-411,-419,-90,836,357,369,450,50,-515,-526,-397,74,905,-659,-309]" },
]

export function parseInput(text) {
  const values = JSON.parse(text)
  if (!Array.isArray(values)) throw new Error('Use a JSON array of integers, such as [10,2,5,3].')
  if (values.length < 2 || values.length > 500) throw new Error('The array needs 2 to 500 values.')
  if (!values.every(Number.isInteger)) throw new Error('Every value must be an integer; 2.5 is not allowed.')
  if (values.some(v => v < -1000 || v > 1000)) throw new Error('Every value must be from -1000 to 1000.')
  return values
}

export function buildTrace(values) {
  const seen = []
  const snap = (index, extra = {}) => ({ index, seen: [...seen], ...extra })
  const frames = [{ phase: 'start', activeLine: L('const seen = new Set()'), pythonLine: P('seen = set()'), snapshot: snap(-1),
    why: 'A pair can only be completed by a value that came earlier, so the scan keeps a record of the values it has already passed.',
    compare: null,
    message: 'Scan the values from left to right; each value is checked against those already seen.' }]
  let found = false
  for (let i = 0; i < values.length && !found; i++) {
    const x = values[i]
    const matches = (seen.includes(2 * x) ? 1 : 0) + (x % 2 === 0 && seen.includes(x / 2) ? 1 : 0)
    frames.push({ phase: 'check', activeLine: L('for (const x of arr)'), pythonLine: P('for x in arr'), snapshot: snap(i, { x }),
      why: 'Only two earlier values can pair with x: its double, or its half when x is even. Both are looked up in the seen values.',
      compare: { left: { label: 'Matches in seen', value: matches }, right: { label: 'Needed', value: 1 }, op: '>=', verdict: matches >= 1 ? 'A match exists, so a pair is found.' : 'No match yet, so x is remembered.' },
      message: `Check ${x}: is ${2 * x} seen (its double), or ${x % 2 === 0 ? `${x / 2} (its half)` : 'no half exists because it is odd'}?` })
    if (matches > 0) {
      found = true
      frames.push({ phase: 'found', activeLine: L('return true'), pythonLine: P('return True'), snapshot: snap(i, { x, found: true }),
        why: 'The earlier match is either double or half of x, so one of the two values is exactly double the other.',
        compare: { left: { label: 'Matches in seen', value: matches }, right: { label: 'Needed', value: 1 }, op: '>=', verdict: 'The count reaches one, so the answer is true.' },
        message: `${x} pairs with an earlier value, so one value is double the other.` })
    } else {
      seen.push(x)
      frames.push({ phase: 'remember', activeLine: L('seen.add(x)'), pythonLine: P('seen.add(x)'), snapshot: snap(i, { x }),
        why: 'With no earlier partner, x is added to the seen values so that a later value can match it.',
        compare: { left: { label: 'Matches in seen', value: matches }, right: { label: 'Needed', value: 1 }, op: '<', verdict: 'No match, so x joins the seen values.' },
        message: `No pair for ${x}; remember it.` })
    }
  }
  if (!found) frames.push({ phase: 'done', activeLine: L('return false'), pythonLine: P('return False'), snapshot: snap(-1, { found }),
    why: 'Every value was checked against the earlier ones without a match, so no value is double another.',
    compare: { left: { label: 'Pairs found', value: 0 }, right: { label: 'Needed', value: 1 }, op: '<', verdict: 'No pair exists, so the answer is false.' },
    message: 'No pair exists. Return false.', result: found })
  return { input: values, result: found, frames }
}

export const code = `function checkIfExist(arr) {
  const seen = new Set()
  for (const x of arr) {
    if (seen.has(2 * x) || (x % 2 === 0 && seen.has(x / 2))) return true
    seen.add(x)
  }
  return false
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def check_if_exist(arr):
    seen = set()
    for x in arr:
        if 2 * x in seen or (x % 2 == 0 and x // 2 in seen):
            return True
        seen.add(x)
    return False
`
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1
