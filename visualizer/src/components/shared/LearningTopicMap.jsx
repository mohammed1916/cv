import { useMemo, useRef, useState } from 'react';
import { LEARNING_TOPICS, LEARNING_CONCEPTS, CONCEPT_BY_ID, conceptPath } from '../../data/learningTaxonomy';
import { MAP_WIDTH, MAP_HEIGHT, CARD_WIDTH, CARD_HEIGHT, topicPosition } from '../../data/learningMapLayout';
import { ALL_PROBLEMS } from '../../data/problemRoutes';
import { buildLearningIndex } from '../../data/learningGraph';
import { motion } from 'framer-motion';
import SvgViewport from './SvgViewport';
import '../PrerequisitesPage.css';

const learningIndex = buildLearningIndex(ALL_PROBLEMS);
const PAD = 260; // room around the grid for a cluster that fans out past its edge
const TOPIC_IDS = new Set(LEARNING_TOPICS.map(topic => topic.id));
const byId = Object.fromEntries(LEARNING_TOPICS.map(topic => [topic.id, topic]));
const topicOf = id => conceptPath(id)[0];
const SUB_W = 180, SUB_H = 44;

// Only links between two top-level topics are drawn on the base map (links to a subtopic were mapped onto an area and looked wrong).
const EDGES = LEARNING_TOPICS.flatMap(topic => topic.requires
  .filter(id => TOPIC_IDS.has(id) && id !== topic.id)
  .map(id => ({ from: byId[id].id, to: topic.id })));

const center = topic => {
  const p = topicPosition(topic);
  return { x: p.x + CARD_WIDTH / 2 + PAD, y: p.y + CARD_HEIGHT / 2 + PAD };
};

// Children are placed on a ring around their parent topic.
function ringLayout(parent, count) {
  const c = center(parent);
  const radius = Math.max(230, count * 34);
  return Array.from({ length: count }, (_, i) => {
    const angle = -Math.PI / 2 + (2 * Math.PI * i) / count;
    return { x: c.x + radius * Math.cos(angle), y: c.y + radius * Math.sin(angle) };
  });
}

const GAP = 14;
const SPRING = { type: 'spring', stiffness: 170, damping: 22, mass: 0.9 };

// Push subtopic spots apart from each other and out of the topic cards, so none overlap.
// Obstacles are the rectangles of every topic card (except the one being opened).
function relax(spots, obstacles) {
  const pts = spots.map(p => ({ ...p }));
  for (let pass = 0; pass < 80; pass++) {
    let moved = false;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[j].x - pts[i].x, dy = pts[j].y - pts[i].y;
        const ox = SUB_W + GAP - Math.abs(dx), oy = SUB_H + GAP - Math.abs(dy);
        if (ox > 0 && oy > 0) {
          moved = true;
          if (ox < oy) { const push = (dx >= 0 ? 1 : -1) * ox / 2; pts[i].x -= push; pts[j].x += push; }
          else { const push = (dy >= 0 ? 1 : -1) * oy / 2; pts[i].y -= push; pts[j].y += push; }
        }
      }
      for (const r of obstacles) {
        const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
        const ox = (SUB_W + r.w) / 2 + GAP - Math.abs(pts[i].x - cx);
        const oy = (SUB_H + r.h) / 2 + GAP - Math.abs(pts[i].y - cy);
        if (ox > 0 && oy > 0) {
          moved = true;
          if (ox < oy) pts[i].x += (pts[i].x >= cx ? 1 : -1) * ox;
          else pts[i].y += (pts[i].y >= cy ? 1 : -1) * oy;
        }
      }
    }
    if (!moved) break;
  }
  return pts;
}

function TopicCard({ topic, own, similar, hasChildren, onTap }) {
  const p = topicPosition(topic);
  const cls = `${own ? ' is-current' : ''}${!own && similar ? ' is-similar' : ''}`;
  return <foreignObject x={p.x + PAD} y={p.y + PAD} width={CARD_WIDTH} height={CARD_HEIGHT + 4} className="learning-map-fo">
    <div xmlns="http://www.w3.org/1999/xhtml" className={`learning-node${cls}`} style={{ width: CARD_WIDTH, minHeight: CARD_HEIGHT }}
      onPointerDown={() => onTap(topic.id)} title={hasChildren ? 'Double-click to open subtopics' : undefined}>
      <div className="learning-node-guide"><strong>{topic.title}</strong>{hasChildren && <small>Double-click to open</small>}</div>
    </div>
  </foreignObject>;
}

// The same topic map as the Learning Map page, read-only, with pan and zoom from SvgViewport.
// Double-click a topic to open it: its subtopics fan out around it, each inheriting the topic's links,
// plus their own links. Collapse closes it again.
// `own` = topic ids of the current problem, `similar` = topic ids of similar problems.
export default function LearningTopicMap({ own = new Set(), similar = new Set() }) {
  const [openId, setOpenId] = useState(null);
  const lastTap = useRef(null);
  const childrenOf = id => learningIndex.byConcept[id]?.children ?? [];

  const onTap = id => {
    const now = Date.now();
    const previous = lastTap.current;
    lastTap.current = { id, time: now };
    if (previous && previous.id === id && now - previous.time < 400 && childrenOf(id).length) {
      lastTap.current = null;
      setOpenId(current => (current === id ? null : id));
    }
  };

  const layout = useMemo(() => {
    if (!openId) return null;
    const parent = byId[openId];
    const kids = childrenOf(openId);
    const ring = ringLayout(parent, kids.length);
    const obstacles = LEARNING_TOPICS.filter(t => t.id !== openId).map(t => { const p = topicPosition(t); return { x: p.x + PAD, y: p.y + PAD, w: CARD_WIDTH, h: CARD_HEIGHT }; });
    const spots = relax(ring, obstacles);
    const kidIds = new Set(kids.map(k => k.id));
    const spotOf = Object.fromEntries(kids.map((k, i) => [k.id, spots[i]]));
    // Links inherited from the topic: every top-level link that touches it now reaches each subtopic.
    const inherited = EDGES.filter(e => e.from === openId || e.to === openId).flatMap(e => {
      const other = e.from === openId ? e.to : e.from;
      const otherPos = center(byId[other]);
      return kids.map(k => ({ key: `${other}-${k.id}`, a: otherPos, b: spotOf[k.id] }));
    });
    // Each subtopic's own links: its requires that point at a sibling or at another visible topic.
    const unique = kids.flatMap(k => {
      const concept = CONCEPT_BY_ID[k.id];
      return (concept?.requires ?? []).flatMap(req => {
        if (kidIds.has(req)) return [{ key: `${req}-${k.id}`, a: spotOf[req], b: spotOf[k.id] }];
        const top = topicOf(req);
        if (top && top !== openId && TOPIC_IDS.has(top)) return [{ key: `${top}-${k.id}`, a: center(byId[top]), b: spotOf[k.id] }];
        return [];
      });
    });
    return { parent, kids, spotOf, inherited, unique };
  }, [openId]);

  const width = MAP_WIDTH + PAD * 2;
  const height = MAP_HEIGHT + PAD * 2;

  return <div className="learning-page learning-page--embed">
    {openId && <div className="learning-map-crumbs">
      <span>Open: <strong>{byId[openId].title}</strong> · {layout.kids.length} subtopics</span>
      <button type="button" onClick={() => setOpenId(null)}>Collapse</button>
    </div>}
    <SvgViewport width={width} height={height} className="learning-map-view">
      {EDGES.map(edge => {
        const a = center(byId[edge.from]), b = center(byId[edge.to]);
        const active = own.has(edge.from) || own.has(edge.to);
        const dim = openId && edge.from !== openId && edge.to !== openId;
        return <line key={`${edge.from}-${edge.to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
          className={`learning-map-edge${active ? ' is-active' : ''}${dim ? ' is-dim' : ''}`} />;
      })}
      {layout && <>
        {layout.inherited.map(e => <motion.line key={`inh-${e.key}`} className="learning-map-edge is-inherited"
          initial={{ x1: e.a.x, y1: e.a.y, x2: e.a.x, y2: e.a.y }} animate={{ x1: e.a.x, y1: e.a.y, x2: e.b.x, y2: e.b.y }} transition={SPRING} />)}
        {layout.unique.map(e => <motion.line key={`uniq-${e.key}`} className="learning-map-edge is-unique"
          initial={{ x1: e.a.x, y1: e.a.y, x2: e.a.x, y2: e.a.y }} animate={{ x1: e.a.x, y1: e.a.y, x2: e.b.x, y2: e.b.y }} transition={SPRING} />)}
        {layout.kids.map(k => {
          const s = layout.spotOf[k.id];
          const c = center(layout.parent);
          return <g key={`spoke-${k.id}`}>
            <motion.line className="learning-map-edge is-spoke" initial={{ x1: c.x, y1: c.y, x2: c.x, y2: c.y }} animate={{ x1: c.x, y1: c.y, x2: s.x, y2: s.y }} transition={SPRING} />
            <motion.g initial={{ x: c.x, y: c.y }} animate={{ x: s.x, y: s.y }} transition={SPRING}>
              <foreignObject x={-SUB_W / 2} y={-SUB_H / 2} width={SUB_W} height={SUB_H} className="learning-map-fo">
                <div xmlns="http://www.w3.org/1999/xhtml" className="learning-map-sub" title={k.title}>{k.title}</div>
              </foreignObject>
            </motion.g>
          </g>;
        })}
      </>}
      {LEARNING_TOPICS.map(topic => <TopicCard key={topic.id} topic={topic} own={own.has(topic.id)} similar={similar.has(topic.id)}
        hasChildren={childrenOf(topic.id).length > 0} onTap={onTap} />)}
    </SvgViewport>
  </div>;
}
