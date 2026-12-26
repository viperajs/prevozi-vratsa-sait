import assert from 'node:assert/strict';
import { test } from 'node:test';
import { WEEK } from '../src/data/site.ts';
import { sofiaNow, statusText } from '../src/lib/hours.ts';

const at = (iso: string) => {
  const { day, hour } = sofiaNow(new Date(iso));
  return statusText(WEEK, day, hour);
};

test('sofiaNow използва часа във Враца, зимен и летен', () => {
  assert.deepEqual(sofiaNow(new Date('2026-12-28T06:30:00Z')), { day: 0, hour: 8.5 });
  assert.deepEqual(sofiaNow(new Date('2026-07-06T06:30:00Z')), { day: 0, hour: 9.5 });
  assert.deepEqual(sofiaNow(new Date('2026-12-27T22:00:00Z')), { day: 0, hour: 0 });
});

test('статус през работен ден', () => {
  assert.equal(at('2026-12-28T05:59:00Z'), 'По график днес: от 08:00');
  assert.equal(at('2026-12-28T06:00:00Z'), 'По график днес: до 20:00');
  assert.equal(at('2026-12-28T18:00:00Z'), 'Отваряме утре в 08:00');
});

test('статус в края на седмицата', () => {
  assert.equal(at('2026-12-26T09:59:00Z'), 'По график днес: до 12:00');
  assert.equal(at('2026-12-26T10:00:00Z'), 'Отваряме в понеделник в 08:00');
  assert.equal(at('2026-12-27T10:00:00Z'), 'Отваряме утре в 08:00');
});
