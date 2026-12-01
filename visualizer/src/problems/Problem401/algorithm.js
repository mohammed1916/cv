// A time h:mm uses 4 hour LEDs (values 8,4,2,1) and 6 minute LEDs (32..1).
// Test every hour 0-11 and minute 0-59; keep the times whose lit-LED count equals turnedOn.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin the search for times with exactly n LEDs lit.' },
  { id: 'hour_bits', label: 'Hour', description: 'Start checking an hour; its lit hour LEDs are counted once.' },
  { id: 'check', label: 'Check time', description: 'The lit count for this time does not equal n, so it is rejected.' },
  { id: 'match_found', label: 'Match', description: 'The lit count equals n, so this time is recorded.' },
  { id: 'done', label: 'Return', description: 'Return every recorded time.' },
]

// Official constraint: 0 <= turnedOn <= 10.
export function parseInput(text) {
  const digits = String(text ?? '').trim()
  if (!/^\d+$/.test(digits)) throw new Error('turnedOn must be a whole number.')
  const n = Number(digits)
  if (n > 10) throw new Error('turnedOn must be between 0 and 10.')
  return n
}

const bitCount = value => value.toString(2).split('').filter(bit => bit === '1').length
const formatTime = (h, m) => `${h}:${String(m).padStart(2, '0')}`

export function buildTrace(turnedOn) {
  const frames = []
  const times = []
  let checked = 0
  const push = fields => frames.push({ times: [...times], checked, turnedOn, h: null, m: null, hBits: null, mBits: null, why: null, compare: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: `We do this step and repeat it for every hour and minute, keeping each time whose lit-LED count equals ${turnedOn}.`, message: `Find all times with exactly ${turnedOn} LED(s) lit.` })
  for (let h = 0; h < 12; h++) {
    const hBits = bitCount(h)
    push({ phase: 'hour_bits', activeLine: 3, h, hBits, why: `Hour ${h} in binary lights ${hBits} hour LED(s). That count is fixed for all 60 minutes of this hour.`, message: `Hour ${h} lights ${hBits} hour LED(s).` })
    for (let m = 0; m < 60; m++) {
      const mBits = bitCount(m)
      checked += 1
      const total = hBits + mBits
      if (total === turnedOn) {
        times.push(formatTime(h, m))
        push({ phase: 'match_found', activeLine: 6, h, m, hBits, mBits,
          why: `Adding the lit LEDs gives ${hBits} + ${mBits} = ${total}, which equals ${turnedOn}, so ${formatTime(h, m)} is a valid time.`,
          compare: { left: { label: 'Lit LEDs', value: total }, right: { label: 'Turned on', value: turnedOn }, op: '=', verdict: 'Equal, so record this time.' },
          message: `${formatTime(h, m)} lights ${hBits} + ${mBits} = ${turnedOn} LEDs: record it.` })
      } else {
        push({ phase: 'check', activeLine: 5, h, m, hBits, mBits,
          why: `${formatTime(h, m)} lights ${hBits} + ${mBits} = ${total} LEDs. That is not ${turnedOn}, so this time is rejected.`,
          compare: { left: { label: 'Lit LEDs', value: total }, right: { label: 'Turned on', value: turnedOn }, op: '≠', verdict: 'Different, so reject it.' },
          message: `${formatTime(h, m)} lights ${hBits} + ${mBits} = ${total} LEDs, not ${turnedOn}.` })
      }
    }
  }
  push({ phase: 'done', activeLine: 7,
    why: `The loop stops here because hours 0 to 11 and minutes 0 to 59 have all been checked. ${times.length} time(s) matched.`,
    message: `Found ${times.length} time(s) after checking ${checked} candidates.` })
  return { input: turnedOn, result: [...times], frames }
}

export const code = [
  'FUNCTION readBinaryWatch(turnedOn)',
  '  times ← empty list',
  '  FOR h ← 0 TO 11 (hours use 4 LEDs)',
  '    FOR m ← 0 TO 59 (minutes use 6 LEDs)',
  '      IF bitCount(h) + bitCount(m) = turnedOn THEN',
  '        APPEND formatted "h:mm" TO times',
  '  RETURN times',
]

export const python = `def read_binary_watch(turned_on):
    times = []
    for h in range(12):
        for m in range(60):
            if bin(h).count("1") + bin(m).count("1") == turned_on:
                times.append(f"{h}:{m:02d}")
    return times`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }
