import { traceLevelOrder } from '../../components/shared/traceLevelOrder.js';

// The queue always traverses left to right; only the completed output row reverses.
export function generateSteps(text) {
  const output=[];
  const lines={3:2,4:4,7:7,8:10,9:11,10:12,11:13,12:15,13:17};
  for(const frame of traceLevelOrder(text)) {
    const levels=frame.levels.map((row,i)=>i%2?[...row].reverse():row);
    const levelNum=frame.phase==='level-done'?levels.length-1:levels.length;
    const leftToRight=levelNum%2===0;
    const mapped={...frame,activeLine:lines[frame.activeLine],result:levels,levelNum,leftToRight,level:frame.currentLevel};
    if(frame.phase==='level-done') {
      const level=leftToRight?frame.currentLevel:[...frame.currentLevel].reverse();
      output.push({...mapped,phase:'reverse',activeLine:14,result:levels.slice(0,-1),level,message:leftToRight?'Keep this row in traversal order.':'Reverse this completed row; the FIFO queue stays unchanged.'});
      output.push({...mapped,level,message:`Save output row ${levelNum}: [${level.join(', ')}].`});
      output.push({...mapped,phase:'direction',activeLine:16,level,leftToRight:!leftToRight,message:'Flip the output direction for the next level.'});
    } else output.push(mapped);
  }
  return output;
}

// ---- Binary Tree Zigzag Level Order Traversal (statement-sourced; see scratch statements/103.md) ----
export function parseInput(text) {
  let arr = text
  if (typeof arr === 'string') {
    try { arr = JSON.parse(arr) } catch { throw new Error('Use a JSON level-order array, such as [3,9,20,null,null,15,7].') }
  }
  if (arr && typeof arr === 'object' && !Array.isArray(arr) && 'root' in arr) arr = arr.root
  if (!Array.isArray(arr) || arr.length > 15) throw new Error('Use a level-order array of at most 15 entries.')
  if (arr.length && arr[0] === null) throw new Error('A level-order array must start with a value or be empty.')
  if (arr.some(v => v !== null && (!Number.isInteger(v) || Math.abs(v) > 100))) throw new Error('Values are integers from -100 to 100, or null.')
  return arr
}

// generateSteps owns the queue snapshots and zigzag rows. Each frame is mapped to the pseudocode line in `code`.
const PSEUDO_LINE_FOR_LEGACY = { 2: 3, 4: 4, 7: 6, 10: 7, 11: 8, 12: 9, 13: 9, 14: 10, 15: 11, 16: 10, 17: 12 }

export function buildTrace(input) {
  const arr = parseInput(input)
  const legacy = generateSteps(JSON.stringify(arr))
  // Reason for each step, built from that frame's own values.
  const whyFor = (frame, index) => {
    const row = frame.currentLevel ?? []
    switch (frame.phase) {
      case 'init':
        return `We do this step and repeat it until the queue is empty. The root ${frame.queue[0]?.val} is the only waiting node, so the first level starts from it.`
      case 'done':
        return frame.result.length
          ? `The loop stops here because the queue is empty. All ${frame.result.length} level row(s) are final.`
          : 'The loop stops here because there is no root, so there are no rows to return.'
      case 'level-start':
        return `This level has ${frame.remaining} waiting node(s), so exactly ${frame.remaining} dequeues belong to it. Children added during the level wait for the next one.`
      case 'dequeue':
        return `Take the front node from the queue. ${frame.remaining} node(s) of this level are still to be taken, including this one.`
      case 'visit':
        return `Add this value to the working row, which now holds [${row.join(', ')}].`
      case 'enqueue':
        return `The queue now holds ${frame.queue.length} node(s): this level's leftovers first, then the children for the next level.`
      case 'level-done':
        return `The level is complete, so its ${row.length} value(s) are saved as one row.`
      case 'reverse':
        return frame.leftToRight
          ? `Level ${frame.levelNum} is even, so the row [${row.join(', ')}] keeps its left-to-right order.`
          : `Level ${frame.levelNum} is odd, so the row [${row.join(', ')}] is reversed for the output only; the queue is unchanged.`
      case 'direction':
        return `The next row runs ${frame.leftToRight ? 'left to right' : 'right to left'}, because the output direction flips after each saved row.`
      default:
        return null
    }
  }
  const frames = legacy.map((frame, index) => {
    const parity = frame.levelNum % 2
    const compare = (frame.phase === 'reverse' || frame.phase === 'direction')
      ? { left: { label: 'Level number mod 2', value: parity }, right: { label: 'Even level', value: 0 }, op: parity === 0 ? '=' : '≠', verdict: parity === 0 ? 'Even, so keep the order left to right.' : 'Odd, so reverse the row.' }
      : null
    return {
      ...frame,
      legacyLine: frame.activeLine,
      activeLine: PSEUDO_LINE_FOR_LEGACY[frame.activeLine],
      explanation: frame.message,
      why: whyFor(frame, index),
      compare,
    }
  })
  return { input: arr, result: legacy.at(-1).result, frames }
}

export const code = `level order (root):
  set result to an empty list
  if the root is empty then return result
  set queue to [root]
  while the queue is not empty:
    set row to an empty list
    take every node that is in the queue now
    for each node taken, add its value to row
    queue the node's children for the next level
    if the level number is odd then reverse row
    append row to result
  return result`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build(arr):
    if not arr or arr[0] is None:
        return None
    root = TreeNode(arr[0])
    queue = [root]
    cursor = 1
    for node in queue:
        if cursor < len(arr) and arr[cursor] is not None:
            node.left = TreeNode(arr[cursor])
            queue.append(node.left)
        cursor += 1
        if cursor < len(arr) and arr[cursor] is not None:
            node.right = TreeNode(arr[cursor])
            queue.append(node.right)
        cursor += 1
    return root

def zigzag_level_order(root):
    result = []
    queue = [build(root)] if build(root) is not None else []
    while queue:
        row = []
        next_queue = []
        for node in queue:
            row.append(node.val)
            if node.left is not None:
                next_queue.append(node.left)
            if node.right is not None:
                next_queue.append(node.right)
        if len(result) % 2 == 1:
            row.reverse()
        result.append(row)
        queue = next_queue
    return result
`

// Maps each pseudocode activeLine to the Python line that performs the same action.
export const pythonLineMap = {
  2: 25,
  3: 26,
  4: 26,
  5: 27,
  6: 28,
  7: 30,
  8: 31,
  9: 32,
  10: 36,
  11: 38,
  12: 40,
}
