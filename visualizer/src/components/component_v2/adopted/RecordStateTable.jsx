import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAdoptedView } from '../adoption.js'
import { pageWindow } from '../model.js'
import '../../shared/RecordStateTable.css'
export default function RecordStateTable({label,columns,rows,activeRow=-1,rowKey}) {
  const v2=useAdoptedView('RecordStateTable');const [selected,setSelected]=useState(null);
  const page=pageWindow(rows.length,activeRow,selected,32);
  return <div {...v2.attributes} className="record-state"><table><caption>{label}</caption><thead><tr>{columns.map(column=><th key={column} scope="col">{column}</th>)}</tr></thead>
    <tbody>{page.count?rows.slice(page.start,page.end).map((row,offset)=>{const index=page.start+offset;return <motion.tr key={rowKey?rowKey(row,index):index} initial={false} layout={v2.motion.enabled?'position':false} transition={v2.motion.transition} className={index===activeRow?'record-state__active':undefined}>
      {columns.map(column=><td key={column} data-chat-selectable data-row={index} data-chat-label={`${label} · row ${index}, ${column}`}>{row[column]===null?'NULL':String(row[column]??'')}</td>)}
    </motion.tr>;}):<tr><td colSpan={Math.max(1,columns.length)}>No rows</td></tr>}</tbody></table>
    {page.count>32&&<nav aria-label={`${label} pages`}><button disabled={!page.page} onClick={()=>setSelected(page.page-1)}>Previous rows</button><span>{page.start+1}–{page.end} of {page.count}</span><button disabled={page.page===page.last} onClick={()=>setSelected(page.page+1)}>Next rows</button><button onClick={()=>setSelected(null)}>Follow active row</button></nav>}
  </div>;
}
