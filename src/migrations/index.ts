import * as migration_20260730_035824_initial from './20260730_035824_initial';

export const migrations = [
  {
    up: migration_20260730_035824_initial.up,
    down: migration_20260730_035824_initial.down,
    name: '20260730_035824_initial'
  },
];
