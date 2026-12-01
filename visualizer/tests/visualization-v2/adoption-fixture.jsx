import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {VisualizationProvider,VisualizationSettings} from '../../src/components/component_v2/Settings.jsx';
// Exercise existing imports, exactly as thousands of problem consumers do.
import IndexedSequence from '../../src/components/shared/IndexedSequence';
import MatrixGrid from '../../src/components/shared/MatrixGrid';
import RecordStateTable from '../../src/components/shared/RecordStateTable';
import PagedGrid from '../../src/components/shared/PagedGrid';
import PointerRail from '../../src/components/shared/PointerRail';
import FlatIndexBounds from '../../src/components/shared/FlatIndexBounds';
function Demo(){const [active,setActive]=useState(0);const [mounted,setMounted]=useState(true);return <VisualizationProvider><VisualizationSettings supportedControls={[]}/><button onClick={()=>setActive(999)}>Seek last</button><button onClick={()=>setActive(0)}>Seek start</button><button onClick={()=>setMounted(v=>!v)}>Toggle all views</button>{mounted&&<>
 <IndexedSequence label="Large sequence" length={1000} valueAt={i=>i*2} roleAt={i=>i%2?'odd':'even'} active={active} indexOffset={10} lift/>
 <MatrixGrid label="Large matrix" matrix={Array.from({length:30},(_,r)=>Array.from({length:40},(_,c)=>r*40+c))} activeFlatIndex={active} showFlatIndices/>
 <RecordStateTable label="Large table" columns={['key','value']} rows={Array.from({length:1000},(_,i)=>({key:i,value:i===0?null:i}))} activeRow={active}/>
 <PagedGrid label="Empty grid" rows={0} columns={0} cellAt={()=>{throw new Error('Empty grids must not read cells')}}/>
 <PointerRail title="Live pointers" values={[1,2,3]} pointers={[{id:'cur',label:'Current',index:active?2:0}]} lift/>
 <FlatIndexBounds length={3} lo={0} hi={2} mid={active?2:0} values={[1,2,3]}/>
 </>}</VisualizationProvider>}
createRoot(document.getElementById('root')).render(<Demo/>);
