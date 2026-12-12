import { useMemo, useRef, useState } from 'react';
import { LEARNING_TOPICS, CONCEPT_BY_ID } from '../../data/learningTaxonomy';
import { MAP_WIDTH, MAP_HEIGHT, CARD_WIDTH, CARD_HEIGHT, MAP_ORIGIN, MAP_COLUMN_WIDTH, MAP_ROW_HEIGHT, topicPosition } from '../../data/learningMapLayout';
import { ALL_PROBLEMS } from '../../data/problemRoutes';
import { buildLearningIndex } from '../../data/learningGraph';
import SvgViewport from './SvgViewport';
import '../PrerequisitesPage.css';

const learningIndex = buildLearningIndex(ALL_PROBLEMS);
const TOPIC_IDS = new Set(LEARNING_TOPICS.map(topic => topic.id));
const byId = Object.fromEntries(LEARNING_TOPICS.map(topic => [topic.id, topic]));
// Only links between two top-level topics are drawn. Links that point at a subtopic
// were mapped onto their area and looked like connections that do not exist, so they are left out.
const EDGES = LEARNING_TOPICS.flatMap(topic => topic.requires
  .filter(id => TOPIC_IDS.has(id) && id !== topic.id)
  .map(id => ({ from: byId[id], to: topic })));
const COLUMN_LABELS = ['01 / Represent data', '02 / Explore & transform', '03 / Reuse & optimize', '04 / Specialize'];
const GRID_COLUMNS = 4;

// SvgViewport captures the pointer on every press, so the browser's dblclick goes to the canvas, not the card.
// Two presses on the same card within 400 ms are therefore counted here instead.
function Card({ id, title, x, y, className, onTap, hasChildren }) {
  return <foreignObject x={x} y={y} width={CARD_WIDTH} height={CARD_HEIGHT + 4} className="learning-map-fo">
    <div xmlns="http://www.w3.org/1999/xhtml" className={`learning-node ${className}`} style={{ width: CARD_WIDTH, minHeight: CARD_HEIGHT }}
      onPointerDown={() => onTap(id)} title={hasChildren ? 'Double-click to open subtopics' : undefined}>
      <div className="learning-node-guide"><strong>{title}</strong>{hasChildren && <small>Double-click for subtopics</small>}</div>
    </div>
  </foreignObject>;
}

// The same topic map as the Learning Map page, drawn read-only, with pan and zoom from SvgViewport.
// Double-click a topic to open its subtopics as a cluster; the breadcrumb returns to the map.
// `own` = topic ids of the current problem, `similar` = topic ids of similar problems.
export default function LearningTopicMap({ own = new Set(), similar = new Set() }) {
  const [trail, setTrail] = useState([]); // open concept ids, outermost first
  const current = trail[trail.length - 1];
  const childrenOf = id => learningIndex.byConcept[id]?.children ?? [];

  const cluster = useMemo(() => {
    if (!current) return null;
    const items = childrenOf(current);
    const rows = Math.max(1, Math.ceil(items.length / GRID_COLUMNS));
    return { items, height: MAP_ORIGIN.y + rows * MAP_ROW_HEIGHT };
  }, [current]);

  const open = id => setTrail(prev => [...prev, id]);
  const lastTap = useRef(null);
  const onTap = id => {
    const now = Date.now();
    const previous = lastTap.current;
    lastTap.current = { id, time: now };
    if (previous && previous.id === id && now - previous.time < 400 && childrenOf(id).length) {
      lastTap.current = null;
      open(id);
    }
  };
  const back = index => setTrail(prev => prev.slice(0, index));

  const crumbs = trail.map(id => CONCEPT_BY_ID[id]?.title ?? id);

  return <div className="learning-page learning-page--embed">
    <nav className="learning-map-crumbs" aria-label="Map location">
      <button type="button" onClick={() => back(0)} disabled={!trail.length}>All areas</button>
      {crumbs.map((title, i) => <span key={trail[i]}> / <button type="button" onClick={() => back(i + 1)} disabled={i === trail.length - 1}>{title}</button></span>)}
    </nav>
    {!current ? (
      <SvgViewport width={MAP_WIDTH} height={MAP_HEIGHT} className="learning-map-view">
        {COLUMN_LABELS.map((text, i) => <text key={text} x={MAP_ORIGIN.x + i * MAP_COLUMN_WIDTH} y={34} className="learning-map-col-label">{text}</text>)}
        {EDGES.map(edge => {
          const start = topicPosition(edge.from), end = topicPosition(edge.to);
          const from = start.x + CARD_WIDTH, to = end.x;
          const d = `M ${from} ${start.y + 40} C ${from + 28} ${start.y + 40}, ${to - 28} ${end.y + 40}, ${to} ${end.y + 40}`;
          const active = own.has(edge.from.id) || own.has(edge.to.id);
          return <path key={`${edge.from.id}-${edge.to.id}`} d={d} className={`learning-map-edge${active ? ' is-active' : ''}`} />;
        })}
        {LEARNING_TOPICS.map(topic => {
          const pos = topicPosition(topic);
          const cls = `${own.has(topic.id) ? 'is-current' : ''}${!own.has(topic.id) && similar.has(topic.id) ? ' is-similar' : ''}`;
          return <Card key={topic.id} id={topic.id} title={topic.title} x={pos.x} y={pos.y} className={cls} onTap={onTap} hasChildren={childrenOf(topic.id).length > 0} />;
        })}
      </SvgViewport>
    ) : (
      <SvgViewport width={MAP_WIDTH} height={cluster.height} className="learning-map-view">
        {cluster.items.map((item, i) => {
          const x = MAP_ORIGIN.x + (i % GRID_COLUMNS) * MAP_COLUMN_WIDTH;
          const y = MAP_ORIGIN.y + Math.floor(i / GRID_COLUMNS) * MAP_ROW_HEIGHT;
          const cls = similar.has(item.id) ? 'is-similar' : '';
          return <Card key={item.id} id={item.id} title={item.title} x={x} y={y} className={cls} onTap={onTap} hasChildren={childrenOf(item.id).length > 0} />;
        })}
      </SvgViewport>
    )}
  </div>;
}
