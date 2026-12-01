import { useState } from 'react'
import { pageWindow } from './model.js'
import { Graph } from './Graph.jsx'
import { heapLayout, listLayout } from './layouts.js'
export function Heap({items, label='Heap', children}) {
  const layout=heapLayout(items);
  return layout ? <Graph {...layout} label={label}>{children}</Graph> : <section aria-label={label}><p>{items.length} heap entries: select a subtree of at most 63 nodes.</p>{children}</section>;
}
export function LinkedList({nodes,links,label='Linked list',children,renderEdge,active=0}) {
  const [selected,setSelected]=useState(null);
  const page=pageWindow(nodes.length,active,selected,16);
  const visible=nodes.slice(page.start,page.end);
  const ids=new Set(visible.map(node=>node.id));
  const internal=links.filter(link=>ids.has(link.from)&&ids.has(link.to));
  const boundary=links.filter(link=>ids.has(link.from)!==ids.has(link.to));
  const layout=listLayout(visible,internal);
  return <section aria-label={`${label} navigation`}>
    <Graph {...layout} label={label} renderEdge={renderEdge}>{children}</Graph>
    {boundary.length>0 && <details><summary>{boundary.length} links cross this page boundary</summary><ul>{boundary.map(link=><li key={link.id}>{link.from} → {link.to} ({ids.has(link.from)?'destination':'source'} is on another page)</li>)}</ul></details>}
    {page.count>16 && <nav aria-label={`${label} pages`}><p>Nodes {page.start}–{page.end-1} of {page.count}. Page order is display order, not link traversal.</p><button disabled={!page.page} onClick={()=>setSelected(page.page-1)}>Previous</button><button disabled={page.page===page.last} onClick={()=>setSelected(page.page+1)}>Next</button><button onClick={()=>setSelected(null)}>Follow pointer</button></nav>}
  </section>;
}
