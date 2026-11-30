import { parseLevelOrderTree } from '../../components/shared/levelOrderTree.js';
import { binaryTreeLayout } from '../../components/shared/binaryTreeLayout.js';
export function generateSteps(text, targetSum) {
    const root = parseLevelOrderTree(text)
    const { positions, edges, nodes: allNodes } = binaryTreeLayout(root)
    const steps = []
    // Search-tree nodes: one per recursive call or skipped child. Snapshotted into every step.
    const treeNodes = []
    let curTreeId = null
    const snap = () => ({ searchNodes: treeNodes.map(n => ({ ...n, children: [...n.children] })), activeNodeId: curTreeId })

    if (!root) {
        return [{
            ...snap(),
            phase: 'done', activeLine: 13, activeId: -1, pathStack: [], completedPaths: [],
            onPathNode: new Set(), positions, edges, allNodes, currentSum: 0, targetSum,
            message: 'Empty tree → return []'
        }]
    }

    const completedPaths = []
    const onPathNode = new Set()

    steps.push({
        ...snap(),
        phase: 'init', activeLine: 2, activeId: -1, pathStack: [], completedPaths: [],
        onPathNode: new Set(), positions, edges, allNodes, currentSum: 0, targetSum,
        message: `Initialize result list. Target sum: ${targetSum}. Start DFS.`
    })

    function dfs(node, path, remainingSum, parentTreeId, choice, depth) {
        const treeId = treeNodes.length
        const parent = parentTreeId === null ? null : treeNodes[parentTreeId]
        if (parent) parent.children.push(treeId)
        const subtitleFor = sum => `path [${path.join(', ')}] · sum ${sum}`
        if (!node) {
            treeNodes.push({ id: treeId, parentId: parentTreeId, depth, choice, title: 'empty', decision: 'pruned',
                pruneReason: 'no child here', subtitle: subtitleFor(targetSum - remainingSum), children: [], status: 'returned' })
            curTreeId = treeId
            steps.push({
                ...snap(),
                phase: 'null', activeLine: 4, activeId: -1,
                pathStack: [...path], completedPaths: [...completedPaths], onPathNode: new Set(onPathNode),
                positions, edges, allNodes, currentSum: targetSum - remainingSum, targetSum,
                message: 'Null node detected. Return from DFS.'
            })
            return
        }

        treeNodes.push({ id: treeId, parentId: parentTreeId, depth, choice, title: `node ${node.val}`,
            decision: 'chosen', subtitle: '', children: [], status: 'waiting' })
        curTreeId = treeId

        path.push(node.val)
        onPathNode.add(node.id)
        const currentSum = targetSum - remainingSum + node.val
        treeNodes[treeId].subtitle = subtitleFor(currentSum)

        steps.push({
            ...snap(),
            phase: 'visit', activeLine: 5, activeId: node.id,
            pathStack: [...path], completedPaths: [...completedPaths], onPathNode: new Set(onPathNode),
            positions, edges, allNodes, currentSum, targetSum,
            message: `Visit node ${node.val}. Current path: [${path.join(', ')}]. Sum so far: ${currentSum}`
        })

        const isLeaf = !node.left && !node.right
        if (isLeaf) {
            steps.push({
                ...snap(),
                phase: 'leaf', activeLine: 6, activeId: node.id,
                pathStack: [...path], completedPaths: [...completedPaths], onPathNode: new Set(onPathNode),
                positions, edges, allNodes, currentSum, targetSum,
                message: `Leaf node! Current path sum: ${currentSum}. Target: ${targetSum}`
            })

            if (currentSum === targetSum) {
                completedPaths.push([...path])
                treeNodes[treeId].subtitle = `saved [${path.join(', ')}]`
                steps.push({
                    ...snap(),
                    phase: 'match', activeLine: 8, activeId: node.id,
                    pathStack: [...path], completedPaths: [...completedPaths], onPathNode: new Set(onPathNode),
                    positions, edges, allNodes, currentSum, targetSum,
                    message: `Sum matches! Save path: [${path.join(', ')}]. Total: ${completedPaths.length}`
                })
            } else {
                treeNodes[treeId].decision = 'ignored'
                treeNodes[treeId].subtitle = `leaf sum ${currentSum} ≠ ${targetSum}`
                steps.push({
                    ...snap(),
                    phase: 'no-match', activeLine: 7, activeId: node.id,
                    pathStack: [...path], completedPaths: [...completedPaths], onPathNode: new Set(onPathNode),
                    positions, edges, allNodes, currentSum, targetSum,
                    message: `Sum doesn't match. ${currentSum} != ${targetSum}`
                })
            }
        } else {
            steps.push({
                ...snap(),
                phase: 'branch', activeLine: 9, activeId: node.id,
                pathStack: [...path], completedPaths: [...completedPaths], onPathNode: new Set(onPathNode),
                positions, edges, allNodes, currentSum, targetSum,
                message: `Internal node. Continue DFS to children. Remaining: ${remainingSum - node.val}`
            })

            if (node.left) {
                dfs(node.left, path, remainingSum - node.val, treeId, 'go left', depth + 1)
                curTreeId = treeId
            } else {
                steps.push({
                    ...snap(),
                    phase: 'no-left', activeLine: 10, activeId: node.id,
                    pathStack: [...path], completedPaths: [...completedPaths], onPathNode: new Set(onPathNode),
                    positions, edges, allNodes, currentSum, targetSum,
                    message: `No left child. Skip.`
                })
            }

            if (node.right) {
                dfs(node.right, path, remainingSum - node.val, treeId, 'go right', depth + 1)
                curTreeId = treeId
            } else {
                steps.push({
                    ...snap(),
                    phase: 'no-right', activeLine: 11, activeId: node.id,
                    pathStack: [...path], completedPaths: [...completedPaths], onPathNode: new Set(onPathNode),
                    positions, edges, allNodes, currentSum, targetSum,
                    message: `No right child. Skip.`
                })
            }
        }

        onPathNode.delete(node.id)
        path.pop()
        treeNodes[treeId].status = 'returned'

        steps.push({
            ...snap(),
            phase: 'backtrack', activeLine: 12, activeId: node.id,
            pathStack: [...path], completedPaths: [...completedPaths], onPathNode: new Set(onPathNode),
            positions, edges, allNodes, currentSum: targetSum - remainingSum, targetSum,
            message: `Backtrack from node ${node.val}. Path: [${path.join(', ')}]`
        })
    }

    dfs(root, [], targetSum, null, 'start', 0)

    steps.push({
        ...snap(),
        phase: 'done', activeLine: 13, activeId: -1,
        pathStack: [], completedPaths: [...completedPaths], onPathNode: new Set(),
        positions, edges, allNodes, currentSum: 0, targetSum,
        message: completedPaths.length > 0
            ? `Found ${completedPaths.length} path(s): ${JSON.stringify(completedPaths)}`
            : 'No paths found that sum to target.'
    })

    return steps
}

// ---- Path Sum II (statement-sourced; see scratch statements/113.md) ----
export function parseInput(text) {
  let obj = text
  if (typeof obj === 'string') {
    try { obj = JSON.parse(obj) } catch { throw new Error('Use a JSON object with a level-order array root and an integer target_sum.') }
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj) || !Array.isArray(obj.root) || !Number.isInteger(obj.target_sum)) throw new Error('Use an object with a level-order array root and an integer target_sum.')
  const { root, target_sum: targetSum } = obj
  if (root.length > 15) throw new Error('The tree may have at most 15 entries in this visualization.')
  if (root.length && root[0] === null) throw new Error('A level-order array must start with a value or be empty.')
  if (root.some(v => v !== null && (!Number.isInteger(v) || Math.abs(v) > 1000))) throw new Error('Values are integers from -1000 to 1000, or null.')
  if (Math.abs(targetSum) > 1000) throw new Error('target_sum is an integer from -1000 to 1000.')
  return { root, target_sum: targetSum }
}

// generateSteps owns the route frames, the working path and the saved matches. Each frame is mapped to the pseudocode line in `code`.
const PSEUDO_LINE_FOR_LEGACY = { 2: 2, 4: 7, 5: 8, 6: 10, 7: 11, 8: 11, 9: 13, 10: 13, 11: 14, 12: 15, 13: 4 }

// One reason per frame, built from that frame's own values (path, running sum, target, node value).
const pathText = frame => `[${frame.pathStack.join(', ')}]`
const WHY_FOR_PHASE = {
  init: frame => `Start with an empty path and target ${frame.targetSum}. The search walks down from the root and tries each route.`,
  null: frame => `The child is empty, so this route ends at path ${pathText(frame)} with sum ${frame.currentSum}. Return without a saved path.`,
  visit: frame => `Add ${frame.pathStack.at(-1)} to the path, which is now ${pathText(frame)}. The running sum becomes ${frame.currentSum}.`,
  leaf: frame => `Node ${frame.pathStack.at(-1)} is a leaf, so the route ${pathText(frame)} is complete with sum ${frame.currentSum}. Check it against ${frame.targetSum}.`,
  match: frame => `The leaf sum ${frame.currentSum} equals the target ${frame.targetSum}, so save the path ${pathText(frame)}.`,
  'no-match': frame => `The leaf sum ${frame.currentSum} is not ${frame.targetSum}, so the path ${pathText(frame)} is not saved.`,
  branch: frame => `Node ${frame.pathStack.at(-1)} is internal with sum ${frame.currentSum}, so ${frame.targetSum - frame.currentSum} remains for its children.`,
  'no-left': frame => `Node ${frame.pathStack.at(-1)} has no left child, so the search skips that side and goes right.`,
  'no-right': frame => `Node ${frame.pathStack.at(-1)} has no right child, so the search skips that side and goes left.`,
  backtrack: frame => `Node ${frame.nodeValue} has no more children to try, so this route stops here. Remove it, leaving the path ${pathText(frame)}.`,
  done: frame => frame.completedPaths.length
    ? `The search is finished and found ${frame.completedPaths.length} route(s) that reach ${frame.targetSum}. Those saved paths are the answer.`
    : `The search is finished and no route reaches ${frame.targetSum}, so the answer is empty.`,
}

// Compare the leaf sum with the target only on leaf frames.
function compareForFrame(frame) {
  if (frame.phase !== 'match' && frame.phase !== 'no-match') return null
  return {
    left: { label: 'Path sum', value: frame.currentSum },
    right: { label: 'Target sum', value: frame.targetSum },
    op: frame.currentSum === frame.targetSum ? '===' : '!==',
    verdict: frame.currentSum === frame.targetSum ? 'Equal, so save the path.' : 'Not equal, so reject the path.',
  }
}

export function buildTrace(input) {
  const { root, target_sum: target } = parseInput(input)
  const legacy = generateSteps(JSON.stringify(root), target)
  const frames = legacy.map((frame, index) => ({
    ...frame,
    index,
    legacyLine: frame.activeLine,
    activeLine: PSEUDO_LINE_FOR_LEGACY[frame.activeLine],
    explanation: frame.message,
    nodeValue: frame.activeId === -1 ? null : frame.allNodes.find(node => node.id === frame.activeId)?.val,
    why: WHY_FOR_PHASE[frame.phase]?.(frame) ?? frame.message,
    compare: compareForFrame(frame),
  }))
  return { input: { root, target_sum: target }, result: legacy.at(-1).completedPaths, frames }
}

export const code = `path sum (root, target_sum):
  set result to an empty list
  call walk with the root and target_sum
  return result

walk(node, remaining):
  if node is empty then return
  add the node value to the path
  set left to remaining minus the node value
  if node is a leaf then
    if left is zero then record a copy of the path
  otherwise
    walk the left child with left
    walk the right child with left
  remove the last value from the path`.split('\n').map((text, index) => ({ line: index + 1, text }))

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

def path_sum(root, target_sum):
    result = []
    path = []
    def walk(node, remaining):
        if node is None:
            return
        path.append(node.val)
        left = remaining - node.val
        if node.left is None and node.right is None:
            if left == 0:
                result.append(list(path))
        else:
            walk(node.left, left)
            walk(node.right, left)
        path.pop()
    walk(build(root), target_sum)
    return result
`

// Maps each pseudocode activeLine to the Python line that performs the same action.
export const pythonLineMap = {
  2: 25,
  3: 39,
  4: 40,
  6: 27,
  7: 28,
  8: 30,
  9: 31,
  10: 32,
  11: 33,
  12: 35,
  13: 36,
  14: 37,
  15: 38,
}
