// Backtracking over cut positions: each step takes a segment of one to three digits for the next octet.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty result list and no octets chosen.' },
  { id: 'enter', label: 'Enter call', description: 'Begin choosing the octet that starts at the current index.' },
  { id: 'check_parts', label: 'Four octets?', description: 'Once four octets are chosen, the string must also be used up.' },
  { id: 'valid_ip', label: 'Valid address', description: 'Four octets used every character, so record the joined address.' },
  { id: 'extra_chars', label: 'Leftover digits', description: 'Four octets are chosen but digits remain, so this path fails.' },
  { id: 'try_part', label: 'Try segment', description: 'Look at the segment of one to three digits that starts here.' },
  { id: 'check_valid', label: 'Octet check', description: 'A segment is valid when it is at most 255 and has no leading zero unless it is a single 0.' },
  { id: 'reject', label: 'Reject segment', description: 'This segment breaks the octet rule, so try the next length.' },
  { id: 'recurse', label: 'Choose & recurse', description: 'Keep the segment, then choose the remaining octets from the next index.' },
  { id: 'undo', label: 'Undo choice', description: 'Remove the segment after its branch is explored.' },
  { id: 'dead_end', label: 'Dead end', description: 'No segment from this index fits, so return without a result.' },
  { id: 'done', label: 'Complete', description: 'Every valid split has been recorded.' },
]

// Official constraints: 1 <= s.length <= 20, and s contains only digits.
export function parseInput(text) {
  const s = String(text ?? '').trim()
  if (s === '') throw new Error('Enter at least one digit.')
  if (!/^\d+$/.test(s)) throw new Error('Use the digits 0 to 9 only.')
  if (s.length > 20) throw new Error('The problem allows at most 20 digits.')
  return s
}

const isOctet = segment => segment.length <= 3 && (segment.length === 1 || segment[0] !== '0') && Number(segment) <= 255

export function buildTrace(s) {
  const frames = []
  const result = []
  const parts = []
  const push = fields => frames.push({
    start: null, end: null, segment: null, valid: null, depth: parts.length,
    parts: [...parts], result: [...result], ...fields,
  })

  push({ phase: 'init', activeLine: 2, message: `Start with an empty result list for "${s}".` })

  function backtrack(start) {
    push({ phase: 'enter', activeLine: 3, start, message: `backtrack(${start}): ${parts.length} octet(s) chosen so far.` })
    if (parts.length === 4) {
      push({ phase: 'check_parts', activeLine: 4, start, message: `Four octets chosen. Is index ${start} the end of "${s}"?` })
      if (start === s.length) {
        const address = parts.join('.')
        result.push(address)
        push({ phase: 'valid_ip', activeLine: 5, start, message: `Every digit is used. Record "${address}".` })
      } else {
        push({ phase: 'extra_chars', activeLine: 5, start, message: `Digits remain after four octets, so this path is not an address.` })
      }
      push({ phase: 'enter', activeLine: 6, start, message: 'Return from this call.' })
      return
    }

    const last = Math.min(start + 2, s.length - 1)
    for (let end = start; end <= last; end++) {
      const segment = s.slice(start, end + 1)
      push({ phase: 'try_part', activeLine: 8, start, end, segment, message: `Try segment "${segment}" (indices ${start} to ${end}).` })
      const valid = isOctet(segment)
      push({ phase: 'check_valid', activeLine: 9, start, end, segment, valid,
        message: `"${segment}": ${Number(segment)} ${Number(segment) <= 255 ? 'is at most 255' : 'is above 255'}, ${segment.length > 1 && segment[0] === '0' ? 'has a leading zero' : 'no leading zero'} → ${valid ? 'valid' : 'invalid'}.` })
      if (!valid) {
        push({ phase: 'reject', activeLine: 9, start, end, segment, valid, message: `"${segment}" is not an octet. Skip it.` })
        continue
      }
      parts.push(segment)
      push({ phase: 'recurse', activeLine: 10, start, end, segment, valid, message: `Keep "${segment}" and recurse from index ${end + 1}.` })
      backtrack(end + 1)
      parts.pop()
      push({ phase: 'undo', activeLine: 10, start, end, segment, valid, message: `Undo "${segment}" to try the next length.` })
    }
    push({ phase: 'dead_end', activeLine: 7, start, message: `No more segments to try from index ${start}.` })
  }

  backtrack(0)
  push({ phase: 'done', activeLine: 12, message: `Done. ${result.length} valid address(es).` })
  return { input: s, result: [...result], frames }
}

export const code = [
  'FUNCTION restoreIpAddresses(s)',
  '  result ← empty list; parts ← empty list',
  '  FUNCTION backtrack(start)',
  '    IF length(parts) = 4 THEN',
  '      IF start = length(s) THEN ADD join(parts, ".") TO result',
  '      RETURN',
  '    FOR end ← start TO min(start + 2, length(s) - 1)',
  '      segment ← s[start..end]',
  '      IF segment is a valid octet THEN',
  '        APPEND segment TO parts; backtrack(end + 1); REMOVE last FROM parts',
  '  backtrack(0)',
  '  RETURN result',
]

export const python = `class Solution:
    def restoreIpAddresses(self, s):
        result = []
        parts = []
        def backtrack(start):
            if len(parts) == 4:
                if start == len(s):
                    result.append(".".join(parts))
                return
            for end in range(start, min(start + 3, len(s))):
                segment = s[start:end + 1]
                if len(segment) > 1 and segment[0] == "0":
                    continue
                if int(segment) > 255:
                    continue
                parts.append(segment)
                backtrack(end + 1)
                parts.pop()
        backtrack(0)
        return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 2, 2: 3, 3: 5, 4: 6, 5: 7, 6: 9, 7: 10, 8: 11, 9: 12, 10: 16, 11: 19, 12: 20 }
