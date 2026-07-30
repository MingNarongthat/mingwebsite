import * as migration_20260730_035824_initial from './20260730_035824_initial';
import * as migration_20260730_071821_add_events_embed_url from './20260730_071821_add_events_embed_url';

export const migrations = [
  {
    up: migration_20260730_035824_initial.up,
    down: migration_20260730_035824_initial.down,
    name: '20260730_035824_initial',
  },
  {
    up: migration_20260730_071821_add_events_embed_url.up,
    down: migration_20260730_071821_add_events_embed_url.down,
    name: '20260730_071821_add_events_embed_url'
  },
];
