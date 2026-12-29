import * as migration_20261229_102435_initial from './20261229_102435_initial';

export const migrations = [
  {
    up: migration_20261229_102435_initial.up,
    down: migration_20261229_102435_initial.down,
    name: '20261229_102435_initial'
  },
];
