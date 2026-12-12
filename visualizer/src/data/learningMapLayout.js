// Single source of truth for where each learning topic sits on the map.
// Used by the Learning Map page and by every embedded map (for example the Template scene).
import { LEARNING_TOPICS, conceptPath } from './learningTaxonomy';

export const MAP_COLUMN_WIDTH = 260;
export const MAP_ROW_HEIGHT = 156;
export const MAP_ORIGIN = { x: 28, y: 64 };
export const MAP_WIDTH = 1060;
export const MAP_HEIGHT = MAP_ORIGIN.y + (Math.max(...LEARNING_TOPICS.map(item => item.row)) + 1) * MAP_ROW_HEIGHT;
export const CARD_WIDTH = 218;
export const CARD_HEIGHT = 92;

export const topicPosition = topic => ({ x: MAP_ORIGIN.x + topic.column * MAP_COLUMN_WIDTH, y: MAP_ORIGIN.y + topic.row * MAP_ROW_HEIGHT });
// Topic ids that a concept rolls up to (its top-level area).
export const topicOf = id => conceptPath(id)[0];
