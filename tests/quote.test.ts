import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildMessage, clipFor, EMPTY_QUOTE, GOODS, itemAt, smsHref, toggle } from '../src/lib/quote.ts';

test('празното запитване е готово за изпращане', () => {
  assert.equal(buildMessage(EMPTY_QUOTE), 'Здравейте! Търся хамали и транспорт.\nМоля за оферта.');
});

test('пълното запитване съдържа всичко попълнено', () => {
  const message = buildMessage({
    mode: 1,
    items: [0, 5],
    fields: { from: ' ж.к. Дъбника ', to: 'Мездра', floor: '4-ти', date: '2027-01-05', note: 'Пиано' },
  });
  assert.equal(
    message,
    'Здравейте! Търся само хамали.\nТовар: мебели, пелети.\nОткъде: ж.к. Дъбника\nДокъде: Мездра\nЕтаж: 4-ти\nКога: 5.01.2027 г.\nБележка: Пиано\nМоля за оферта.',
  );
});

test('полета само с интервали се пропускат', () => {
  assert.equal(buildMessage({ mode: 0, items: [], fields: { from: '   ' } }), buildMessage(EMPTY_QUOTE));
});

test('toggle добавя подредено и маха', () => {
  assert.deepEqual(toggle([3], 1), [1, 3]);
  assert.deepEqual(toggle([1, 3], 3), [1]);
});

test('докосване по камиона намира своята колона', () => {
  assert.equal(itemAt(2), null);
  assert.equal(itemAt(4.2), 0);
  assert.equal(itemAt(71), GOODS.length - 1);
  assert.equal(itemAt(90), null);
  assert.equal(clipFor(0), 'inset(21% 87.41% 33% 4.10%)');
});

test('SMS адресът пренася кирилица и нови редове', () => {
  const href = smsHref('+359887222602', 'Здравейте!\nТест & проба');
  assert.ok(href.startsWith('sms:+359887222602?&body='));
  assert.equal(decodeURIComponent(href.split('body=')[1] ?? ''), 'Здравейте!\nТест & проба');
});
