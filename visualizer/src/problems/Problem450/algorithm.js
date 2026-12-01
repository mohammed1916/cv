// Delete a key from a BST recursively. If the node has at most one child, it is replaced by that child.
// If it has two children, its value becomes the smallest value in its right subtree (the inorder
// successor), and that successor is then deleted from the right subtree, where it has no left child.
import { fromLevelOrder } from '../../components/shared/binaryTree.js'

// Official constraints (checked against the local statement copy): 0 <= nodes <= 10^4, values unique,
// -10^5 <= value <= 10^5, the tree is a BST, and -10^5 <= key <= 10^5.
const MAX_NODES = 10000
const LIMIT = 100000

export const phases = [
  { id: 'start', label: 'Start', description: 'Search for the key from the root.' },
  { id: 'not_found', label: 'Not found', description: 'An empty child is reached, so the key is absent and the tree is returned unchanged.' },
  { id: 'checking', label: 'Compare', description: 'Compare the key with this node value to choose a direction.' },
  { id: 'go_left', label: 'Go left', description: 'The key is smaller, so it can only be in the left subtree.' },
  { id: 'go_right', label: 'Go right', description: 'The key is larger, so it can only be in the right subtree.' },
  { id: 'found_node', label: 'Found', description: 'This node holds the key. Decide how to remove it.' },
  { id: 'delete_node', label: 'Splice out', description: 'With at most one child, the node is replaced by that child, or by nothing if it is a leaf.' },
  { id: 'successor', label: 'Find successor', description: 'With two children, walk left in the right subtree to find the smallest value, the inorder successor.' },
  { id: 'replace', label: 'Copy successor', description: 'Copy the successor value into this node. The key is gone now.' },
  { id: 'remove_successor', label: 'Remove successor', description: 'Delete the successor from the right subtree; it has no left child, so this is a simple splice.' },
  { id: 'done', label: 'Complete', description: 'Return the root of the updated tree.' },
]

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter JSON with "tree" (level-order array, null for missing children) and "key", for example {"tree":[5,3,6],"key":3}.')
  }
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.tree)) throw new Error('The input needs a "tree" array.')
  if (!Number.isInteger(parsed.key) || Math.abs(parsed.key) > LIMIT) throw new Error(`"key" must be an integer from -${LIMIT} to ${LIMIT}.`)
  const count = parsed.tree.filter(slot => slot !== null).length
  if (count > MAX_NODES) throw new Error(`At most ${MAX_NODES} nodes.`)
  parsed.tree.forEach((slot, index) => {
    if (slot !== null && (!Number.isInteger(slot) || Math.abs(slot) > LIMIT)) throw new Error(`Entry ${index} must be an integer from -${LIMIT} to ${LIMIT}, or null.`)
  })
  const root = fromLevelOrder(parsed.tree)
  const inorder = []
  const walk = node => { if (node) { walk(node.left); inorder.push(node.val); walk(node.right) } }
  walk(root)
  if (new Set(inorder).size !== inorder.length) throw new Error('Each node value must be unique.')
  for (let k = 1; k < inorder.length; k++) {
    if (inorder[k] < inorder[k - 1]) throw new Error('The tree must be a binary search tree.')
  }
  return { root, key: parsed.key }
}

const copy = node => (node ? { val: node.val, left: copy(node.left), right: copy(node.right) } : null)

// Returns { input, result, frames }. The tree is mutated in place as the algorithm runs; every frame stores a copy.
export function buildTrace({ root, key }) {
  const inputTree = toLevelOrderFromNested(root)
  const present = contains(root, key)
  const frames = []
  let current = root
  const snap = fields => frames.push({ current: null, found: null, successor: null, ...fields, tree: copy(current) })

  snap({ why: `We do this step and repeat it until the key is found or an empty child is reached. Search for ${key} from the root, comparing at each node.`, phase: 'start', activeLine: 1, message: `Search for key ${key} from the root.` })

  function del(node, k, path) {
    if (node === null) {
      snap({ why: `An empty child is reached, so key ${k} is not in this part of the tree. The search stops here and this branch is returned unchanged.`, phase: 'not_found', activeLine: 2, message: `Reached an empty child: key ${k} is not in the tree here.` })
      return null
    }
    snap({ why: `At node ${node.val}, compare ${k} with ${node.val}. A BST sends smaller keys left and larger keys right, so this comparison picks the one direction the key can take.`, compare: { left: { label: 'Key', value: k }, right: { label: 'Node', value: node.val }, op: k < node.val ? '<' : k > node.val ? '>' : '=', verdict: k < node.val ? 'Smaller, so go left.' : k > node.val ? 'Larger, so go right.' : 'Equal, so this node is the one to delete.' }, phase: 'checking', activeLine: 3, current: path, message: `At node ${node.val}: compare ${k} with ${node.val}.` })
    if (k < node.val) {
      snap({ why: `${k} is smaller than ${node.val}, so the key can only be in the left subtree. The search moves to the left child.`, phase: 'go_left', activeLine: 4, current: path, message: `${k} < ${node.val}: search the left subtree.` })
      node.left = del(node.left, k, path + 'L')
      return node
    }
    if (k > node.val) {
      snap({ why: `${k} is larger than ${node.val}, so the key can only be in the right subtree. The search moves to the right child.`, phase: 'go_right', activeLine: 6, current: path, message: `${k} > ${node.val}: search the right subtree.` })
      node.right = del(node.right, k, path + 'R')
      return node
    }
    snap({ why: `Node ${node.val} at ${path === '' ? 'the root' : path} holds key ${k}. The search ends here, and this node is removed next.`, phase: 'found_node', activeLine: 7, current: path, found: path, message: `Found ${k} at this node.` })
    if (node.left === null) {
      snap({ why: 'The loop stops here because this node has no left child. Replace it with its right child, which may be empty, and the search ends.', phase: 'delete_node', activeLine: 8, found: path, message: 'No left child: replace this node with its right child (which may be empty).' })
      return node.right
    }
    if (node.right === null) {
      snap({ why: 'The loop stops here because this node has no right child. Replace it with its left child, and the search ends.', phase: 'delete_node', activeLine: 9, found: path, message: 'No right child: replace this node with its left child.' })
      return node.left
    }
    let successorPath = path + 'R'
    let successorNode = node.right
    while (successorNode.left !== null) {
      successorNode = successorNode.left
      successorPath += 'L'
    }
    snap({ why: `This node has two children, so it cannot be spliced out directly. Walking left inside the right subtree reaches ${successorNode.val}, the smallest value larger than ${k}.`, phase: 'successor', activeLine: 10, found: path, successor: successorPath, message: `Two children: the inorder successor is ${successorNode.val}, the smallest value on the right.` })
    node.val = successorNode.val
    snap({ why: `Copy ${successorNode.val} into this node. Every value on its right is larger than ${successorNode.val}, so the BST order still holds.`, phase: 'replace', activeLine: 11, found: path, successor: successorPath, message: `Copy ${successorNode.val} into this node.` })
    snap({ why: `The old copy of ${successorNode.val} still sits in the right subtree. Delete it there; it has no left child, so that deletion is a simple splice.`, phase: 'remove_successor', activeLine: 12, found: path, successor: successorPath, message: `Now remove the old copy of ${successorNode.val} from the right subtree.` })
    node.right = del(node.right, successorNode.val, path + 'R')
    return node
  }

  current = del(root, key, '')
  snap({ why: `${present ? `The loop stops here because key ${key} has been removed. Return the root of the updated tree.` : `The search stops here because key ${key} is absent. The tree is returned unchanged.`}`, phase: 'done', activeLine: 13, message: present ? 'Deletion complete. Return the updated root.' : 'Key not found: the tree is returned unchanged.' })
  return { input: { tree: inputTree, key }, result: copy(current), frames }
}

function contains(node, key) {
  if (node === null) return false
  if (key === node.val) return true
  return key < node.val ? contains(node.left, key) : contains(node.right, key)
}

// Level-order array of a nested tree, used to show the original input back to the learner.
function toLevelOrderFromNested(root) {
  if (!root) return []
  const out = []
  const queue = [root]
  for (let index = 0; index < queue.length; index++) {
    const node = queue[index]
    if (node === null) { out.push(null); continue }
    out.push(node.val)
    queue.push(node.left, node.right)
  }
  while (out.length && out.at(-1) === null) out.pop()
  return out
}

export const code = [
  'FUNCTION deleteNode(root, key)',
  '  IF root is null THEN RETURN null',
  '  IF key < root.val THEN',
  '    root.left ← deleteNode(root.left, key)',
  '  ELSE IF key > root.val THEN',
  '    root.right ← deleteNode(root.right, key)',
  '  ELSE',
  '    IF root.left is null THEN RETURN root.right',
  '    IF root.right is null THEN RETURN root.left',
  '    successor ← smallest value in root.right',
  '    root.val ← successor',
  '    root.right ← deleteNode(root.right, successor)',
  '  RETURN root',
]

export const python = `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def delete_node(root, key):
    if root is None:
        return None
    if key < root.val:
        root.left = delete_node(root.left, key)
    elif key > root.val:
        root.right = delete_node(root.right, key)
    else:
        if root.left is None:
            return root.right
        if root.right is None:
            return root.left
        successor = root.right
        while successor.left is not None:
            successor = successor.left
        root.val = successor.val
        root.right = delete_node(root.right, successor.val)
    return root`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 7, 2: 8, 3: 10, 4: 11, 5: 12, 6: 13, 7: 14, 8: 15, 9: 17, 10: 19, 11: 22, 12: 23, 13: 24 }
