import { forwardRef, useId } from 'react'
import { AnimatePresence, LayoutGroup, motion, useIsPresent } from 'framer-motion'
import { useVisualMotion } from './useVisualMotion.js'
import { validateFlow } from './motion.js'

const EntityCard = forwardRef(function EntityCard({item,namespace,policy,kind},ref) {
  const present=useIsPresent();
  const entry=kind==='stack'?{y:-44,scale:.82}:kind==='queue'?{x:48,scale:.92}:{y:-20,scale:.9};
  const departure=kind==='stack'?{y:-52,x:28,scale:.86}:kind==='queue'?{x:-48,scale:.92}:{y:-20,scale:.9};
  return <motion.div ref={ref} layout={policy.enabled} layoutId={`${namespace}-${item.id}`} data-entity-id={item.id} data-present={present} aria-hidden={!present}
    className={`viz2-entity${item.active?' is-active':''}`}
    initial={policy.enabled?{...entry,opacity:0}:false}
    animate={{x:0,y:0,scale:1,opacity:1}}
    exit={policy.enabled?{...departure,opacity:0}:{opacity:0}}
    transition={{...policy.transition,opacity:policy.fade}}>
    <strong>{item.label}</strong>{item.detail && <small>{item.detail}</small>}
  </motion.div>
});

/** Stable IDs move through named containers; the supplied frame is always authoritative. */
export function EntityFlow({containers,label='Object movement',caption,runKey='default'}) {
  const namespace=useId();
  const policy=useVisualMotion();
  const error=validateFlow(containers);
  if(error)return <section aria-label={label}><p>{error}</p></section>;
  return <section className="viz2-flow" aria-label={label} data-motion={policy.enabled?'on':'off'}>
    <h3>{label}</h3>{caption && <p>{caption}</p>}
    <LayoutGroup id={`${namespace}-${runKey}`}><motion.div layoutScroll className="viz2-flow-lanes">
      {containers.map(container=><section key={container.id} className="viz2-flow-lane" aria-label={container.label} data-container-id={container.id}>
        <h4>{container.label} <small>({container.items.length})</small></h4>
        {container.kind==='stack' && <small>Top ↑ · last item pushed</small>}
        {container.kind==='queue' && <small>Front ← · remove here / add at back →</small>}
        <div className={`viz2-flow-items viz2-flow-items--${container.kind??'set'}`}>
          <AnimatePresence initial={false} mode="popLayout">{container.items.map(item=><EntityCard key={`${runKey}-${item.id}`} namespace={`${namespace}-${runKey}`} item={item} policy={policy} kind={container.kind}/>)}</AnimatePresence>
          {!container.items.length && <span className="viz2-flow-empty">Empty</span>}
        </div>
      </section>)}
    </motion.div></LayoutGroup>
  </section>;
}
export function AnimatedStack({items, incoming=[], outgoing=[], label='Stack operations', runKey}) {
  return <EntityFlow label={label} runKey={runKey} containers={[{id:'incoming',label:'Incoming',items:incoming},{id:'stack',label:'Stack',kind:'stack',items},{id:'outgoing',label:'Popped',items:outgoing}]}/>;
}
export function AnimatedQueue({items, incoming=[], outgoing=[], label='Queue operations', runKey}) {
  return <EntityFlow label={label} runKey={runKey} containers={[{id:'incoming',label:'Incoming',items:incoming},{id:'queue',label:'FIFO queue',kind:'queue',items},{id:'outgoing',label:'Processed',items:outgoing}]}/>;
}
