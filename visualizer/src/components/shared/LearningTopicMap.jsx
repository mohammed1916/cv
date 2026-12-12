import { LEARNING_TOPICS } from '../../data/learningTaxonomy';
import { MAP_WIDTH, MAP_HEIGHT, CARD_WIDTH, CARD_HEIGHT, topicPosition, topicOf } from '../../data/learningMapLayout';
import '../PrerequisitesPage.css';

const byId = Object.fromEntries(LEARNING_TOPICS.map(topic => [topic.id, topic]));
const EDGES = LEARNING_TOPICS.flatMap(topic => [...new Set(topic.requires.map(topicOf))]
  .filter(id => byId[id] && id !== topic.id).map(id => ({ from: byId[id], to: topic })));
const COLUMN_LABELS = ['01 / Represent data', '02 / Explore & transform', '03 / Reuse & optimize', '04 / Specialize'];

// The same topic map as the Learning Map page, drawn read-only.
// `own` = topic ids of the current problem, `similar` = topic ids of similar problems.
export default function LearningTopicMap({ own = new Set(), similar = new Set() }) {
  return <div className="learning-page learning-page--embed">
    <div className="learning-map-scroll">
      <div className="learning-map" style={{ height: MAP_HEIGHT }}>
        <div className="learning-columns">{COLUMN_LABELS.map(text => <span key={text}>{text}</span>)}</div>
        <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} style={{ height: MAP_HEIGHT }} aria-hidden="true">
          {EDGES.map(edge => {
            const start = topicPosition(edge.from), end = topicPosition(edge.to);
            const from = start.x + CARD_WIDTH, to = end.x;
            const d = `M ${from} ${start.y + 40} C ${from + 28} ${start.y + 40}, ${to - 28} ${end.y + 40}, ${to} ${end.y + 40}`;
            const active = own.has(edge.from.id) || own.has(edge.to.id);
            return <path key={`${edge.from.id}-${edge.to.id}`} d={d} className={active ? 'is-active' : ''} />;
          })}
        </svg>
        {LEARNING_TOPICS.map(topic => {
          const pos = topicPosition(topic);
          const cls = `learning-node${own.has(topic.id) ? ' is-current' : ''}${!own.has(topic.id) && similar.has(topic.id) ? ' is-similar' : ''}`;
          return <div key={topic.id} className={cls} style={{ left: pos.x, top: pos.y, width: CARD_WIDTH, minHeight: CARD_HEIGHT }}>
            <div className="learning-node-guide"><strong>{topic.title}</strong></div>
          </div>;
        })}
      </div>
    </div>
  </div>;
}
