// Strobogrammatic check: read the digits from both ends at once. A digit must rotate into its
// mirror-position partner, and a middle digit (if any) must rotate to itself.

// A digit rotated by 180 degrees. Digits 2, 3, 4, 5 and 7 have no valid rotation.
export const ROTATION = { 0: '0', 1: '1', 6: '9', 8: '8', 9: '6' }

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the outer pointers at both ends of the digit string.' },
  { id: 'compare', label: 'Compare pair', description: 'Rotate the left digit and check it equals the right digit (or the centre rotates to itself).' },
  { id: 'advance', label: 'Move inward', description: 'The pair matches, so move both pointers one place toward the centre.' },
  { id: 'reject', label: 'Mismatch', description: 'This pair cannot be rotated into place, so the number is not strobogrammatic.' },
  { id: 'done', label: 'Return', description: 'Every pair matched (or the pointers crossed), so the answer is true.' },
]

// Unverified against the official statement (not in local-reference): 1 <= length <= 50 and digits only.
export function parseInput(text) {
  const digits = String(text ?? '').trim()
  if (!/^[0-9]+$/.test(digits)) throw new Error('Enter digits 0 to 9 only.')
  if (digits.length > 50) throw new Error('Use at most 50 digits (unverified official bound).')
  return digits
}

export function buildTrace(num) {
  const frames = []
  let left = 0
  let right = num.length - 1
  const emit = fields => frames.push({ num, left, right, rotated: null, ok: null, ...fields })

  emit({ phase: 'init', activeLine: 2, message: `Rotation table: 0, 1 and 8 map to themselves; 6 and 9 swap. Start with left = 0 and right = ${right}.` })

  while (left <= right) {
    const a = num[left]
    const b = num[right]
    const rotated = ROTATION[a] ?? null
    const ok = rotated !== null && rotated === b
    if (!ok) {
      emit({ phase: 'reject', activeLine: 5, left, right, rotated, ok: false, message: rotated === null
        ? `'${a}' has no valid rotation, so the number cannot be strobogrammatic.`
        : `'${a}' rotates to '${rotated}', but the mirror position holds '${b}'.` })
      return { input: num, result: false, frames: finish(frames, num, false) }
    }
    const centre = left === right
    emit({ phase: 'compare', activeLine: 5, left, right, rotated, ok: true, message: centre
      ? `Centre '${a}' rotates to itself.`
      : `'${a}' at ${left} rotates to '${rotated}', matching '${b}' at ${right}.` })
    left += 1
    right -= 1
    emit({ phase: 'advance', activeLine: 6, left, right, rotated, ok: true, message: `Move both pointers inward: left = ${left}, right = ${right}.` })
  }

  return { input: num, result: true, frames: finish(frames, num, true) }
}

function finish(frames, num, verdict) {
  frames.push({ phase: 'done', activeLine: 7, num, left: null, right: null, rotated: null, ok: verdict, message: `Return ${verdict}.` })
  return frames
}

export const code = [
  'FUNCTION isStrobogrammatic(num)',
  '  rot ← {0:0, 1:1, 6:9, 8:8, 9:6}',
  '  left ← 0; right ← length(num) − 1',
  '  WHILE left ≤ right',
  '    IF num[left] has no rot OR rot[num[left]] ≠ num[right] THEN RETURN false',
  '    left ← left + 1; right ← right − 1',
  '  RETURN true',
]

export const python = `def is_strobogrammatic(num):
    rot = {'0': '0', '1': '1', '6': '9', '8': '8', '9': '6'}
    left, right = 0, len(num) - 1
    while left <= right:
        if num[left] not in rot or rot[num[left]] != num[right]:
            return False
        left += 1
        right -= 1
    return True`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 9 }
