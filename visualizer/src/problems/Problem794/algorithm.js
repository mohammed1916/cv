export const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
export function parseInput(text) {
  const b = JSON.parse(text)
  const err = 'Enter a JSON array of 3 strings, each exactly 3 characters from space, X and O, e.g. ["XOX"," X ","   "].'
  if (!Array.isArray(b) || b.length !== 3 || !b.every(r => typeof r === 'string' && /^[XO ]{3}$/.test(r))) throw new Error(err)
  return b
}
export function buildTrace(board) {
  const cells = board.join('')
  const x = [...cells].filter(c => c === 'X').length
  const o = [...cells].filter(c => c === 'O').length
  const win = p => LINES.find(l => l.every(i => cells[i] === p)) || null
  const base = { cells: [...cells], x, o, line: null }
  const frames = [{ ...base, phase: 'start', activeLine: 1, pythonLine: 2, x: 0, o: 0, why: 'We check the board against the game rules one at a time and stop at the first rule it breaks. First we read the nine cells in order, because every rule depends on how many X and O marks are on the board.', compare: null, message: 'X moves first, so a real game must satisfy strict count and winner rules.' }]
  let result = true
  const diffCompare = { left: { label: 'X minus O', value: x - o }, right: { label: 'Allowed', value: '0 or 1' }, op: o > x || x > o + 1 ? 'outside' : 'inside', verdict: o > x || x > o + 1 ? 'The difference must be 0 or 1, so this count is impossible.' : 'The difference is 0 or 1, so the counts can occur in turn order.' }
  frames.push({ ...base, phase: 'count', activeLine: 1, pythonLine: 3, why: `X has ${x} marks and O has ${o}. X moves first, so X should lead O by 0 or 1; the difference is ${x - o}.`, compare: diffCompare, message: `Count pieces: X = ${x}, O = ${o}.` })
  if (o > x || x > o + 1) {
    result = false
    frames.push({ ...base, phase: 'invalid', activeLine: 2, pythonLine: 8, why: `The count rule fails: the difference ${x - o} is outside 0 to 1. The loop stops here because no game can produce these counts, so the board is unreachable.`, compare: diffCompare, message: `X must have equal pieces or exactly one more than O (X moves first); ${x} vs ${o} is impossible.` })
  } else {
    const wx = win('X'), wo = win('O')
    frames.push({ ...base, phase: 'check', activeLine: 3, pythonLine: 9, line: wx, why: 'The counts pass. Now we look for a completed X line, because a finished game stops as soon as someone wins.', compare: null, message: wx ? `X has a winning line (${wx.join(',')}).` : 'X has no winning line.' })
    if (wx && x !== o + 1) {
      result = false
      frames.push({ ...base, phase: 'invalid', activeLine: 3, pythonLine: 10, line: wx, why: `X has a line, so X must have made the last move, which needs X to lead by exactly one. The difference is ${x - o}. The check stops here: the board is unreachable.`, compare: { left: { label: 'X minus O', value: x - o }, right: { label: 'Needed for an X win', value: 1 }, op: x === o + 1 ? '=' : '!=', verdict: 'X winning with equal counts would mean O moved last, which is impossible.' }, message: 'X won, so the game ended right after an X move: X must have exactly one more piece than O.' })
    } else {
      frames.push({ ...base, phase: 'check', activeLine: 4, pythonLine: 11, line: wo, why: 'X passes its line test. Next we look for a completed O line, which would mean O made the last move.', compare: null, message: wo ? `O has a winning line (${wo.join(',')}).` : 'O has no winning line.' })
      if (wo && x !== o) {
        result = false
        frames.push({ ...base, phase: 'invalid', activeLine: 4, pythonLine: 12, line: wo, why: `O has a line, so O made the last move and the counts must be equal. X has ${x} and O has ${o}. The check stops here: the board is unreachable.`, compare: { left: { label: 'X', value: x }, right: { label: 'O', value: o }, op: x > o ? '>' : '<', verdict: 'Equal counts are required when O wins, so this board cannot occur.' }, message: 'O won, so the game ended right after an O move: counts must be equal.' })
      }
    }
  }
  const stopped = result ? '' : o > x || x > o + 1 ? 'the count rule' : win('X') && x !== o + 1 ? 'the X winner rule' : 'the O winner rule'
  frames.push({ ...base, phase: 'done', activeLine: result ? 5 : o > x || x > o + 1 ? 2 : win('X') && x !== o + 1 ? 3 : 4, pythonLine: result ? 13 : o > x || x > o + 1 ? 8 : win('X') && x !== o + 1 ? 10 : 12, why: result ? 'Every rule passed, so the loop reached the final return with no failure. The board is reachable.' : `We stop at ${stopped}, which failed, so the answer is False.`, compare: null, message: result ? 'All rules hold: the board is reachable.' : 'The board is not reachable in a valid game.' })
  return { input: board, result, frames }
}
export const code = `set cells to the nine cells read in order, x = count of X, o = count of O
if o is greater than x or x is greater than o + 1 then return False
if X has a winning line and x is not o + 1 then return False
if O has a winning line and x is not o then return False
return True`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def valid_tic_tac_toe(board):
    cells = "".join(board)
    x, o = cells.count("X"), cells.count("O")
    lines = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]
    def wins(p):
        return any(all(cells[i] == p for i in line) for line in lines)
    if o > x or x > o + 1:
        return False
    if wins("X") and x != o + 1:
        return False
    if wins("O") and x != o:
        return False
    return True
`
