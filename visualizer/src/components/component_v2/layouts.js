// Layouts preserve entity IDs. Values are labels, never identity keys.
export function heapLayout(items) {
  if (items.length > 63) return null;
  const levels = Math.max(1, Math.ceil(Math.log2(items.length + 1)));
  const nodes = items.map((item, index) => {
    const level = Math.floor(Math.log2(index + 1));
    const first = 2 ** level - 1;
    return { ...item, x: (index - first + .5) * 600 / 2 ** level, y: levels > 1 ? level * 340 / (levels - 1) : 170 };
  });
  const edges = nodes.slice(1).map((node, offset) => ({id:`heap-edge-${node.id}`,from:nodes[Math.floor(offset/2)].id,to:node.id,directed:true}));
  return {nodes,edges};
}
export function listLayout(nodes, links) {
  if (nodes.length > 32) return null;
  // Explicit links retain rewrites, disconnected nodes and cycles; adjacency is never guessed.
  return {nodes:nodes.map((node,index)=>({...node,x:40+(index%8)*74,y:40+Math.floor(index/8)*100})),edges:links};
}
