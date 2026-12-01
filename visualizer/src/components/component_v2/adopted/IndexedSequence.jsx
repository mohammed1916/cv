import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAdoptedView } from '../adoption.js'
import { pageWindow } from '../model.js'
import '../../shared/AlgorithmWorkspace.css'

// Preserves the old callable value/role API and chat coordinates. Reads only the visible page.
export default function IndexedSequence({label,length,valueAt,active=-1,roleAt=()=>'',indexOffset=0,lift=false,itemKey}) {
  const v2=useAdoptedView('IndexedSequence');
  const [selected,setSelected]=useState(null);
  const page=pageWindow(length,active,selected);
  const spec=lift===true?{scale:1.15,y:-6}:lift||null;
  return <section {...v2.attributes} className="algorithm-sequence" aria-label={label}><h3>{label}</h3>
    <div className="algorithm-sequence__cells">{Array.from({length:page.end-page.start},(_,offset)=>{
      const index=page.start+offset,role=roleAt(index),current=index===active;
      const indexLabel=<small className="algorithm-sequence__index">[{index+indexOffset}]</small>;
      return <motion.div key={itemKey?itemKey(index):index} className="algorithm-sequence__slot" layout={v2.motion.enabled?'position':false} initial={false} transition={v2.motion.transition}>
        <motion.div className={`algorithm-sequence__cell ${current?'is-active':''}`} data-chat-selectable data-index={index+indexOffset} data-chat-label={`${label} [${index+indexOffset}]`} data-role={role}
          initial={false} animate={{scale:current&&spec?spec.scale??1:1,y:current&&spec?spec.y??0:0}} transition={v2.motion.transition}>
          {v2.settings.indices==='inside'&&indexLabel}<strong>{valueAt(index)}</strong>
        </motion.div>
        {v2.settings.indices==='below'&&indexLabel}
        <span className="algorithm-sequence__role">{current?'current':role||'\u00a0'}</span>
      </motion.div>;
    })}</div>
    {page.count>32&&<nav aria-label={`${label} pages`}><button disabled={page.page===0} onClick={()=>setSelected(page.page-1)}>Previous page</button><span>{page.start+1}–{page.end} of {page.count}</span><button disabled={page.page===page.last} onClick={()=>setSelected(page.page+1)}>Next page</button><button onClick={()=>setSelected(null)}>Follow current</button></nav>}
  </section>;
}
