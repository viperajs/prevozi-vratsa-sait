import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildMessage, clipFor, EMPTY_QUOTE, fieldName, GOODS, itemAt, missingFields, MODES, toggle, viberHref } from '../src/lib/quote.ts';

test('празното запитване е готово за изпращане', () => {
  assert.equal(buildMessage(EMPTY_QUOTE), 'Здравейте! Търся хамали и транспорт.\nМоля за оферта.');
});

test('пълното запитване съдържа всичко попълнено', () => {
  const message = buildMessage({
    mode: 1,
    items: [0, 3],
    fields: { from: ' ж.к. Дъбника ', to: 'Мездра', floor: '4-ти', date: '2027-01-05', note: 'Пиано' },
  });
  assert.equal(
    message,
    'Здравейте! Търся само хамали.\nТовар: мебели, дърва и пелети.\nОткъде: ж.к. Дъбника\nДокъде: Мездра\nЕтаж: 4-ти\nКога: 5.01.2027 г.\nБележка: Пиано\nМоля за оферта.',
  );
});

test('полета само с интервали се пропускат', () => {
  assert.equal(buildMessage({ mode: 0, items: [], fields: { from: '   ' } }), buildMessage(EMPTY_QUOTE));
});

test('адресите, етажът и датата са задължителни, бележката не е', () => {
  assert.deepEqual(missingFields(EMPTY_QUOTE), ['from', 'to', 'floor', 'date']);
  const fields = { from: 'ж.к. Дъбника', to: '   ', floor: '4-ти', date: '2027-01-05' };
  assert.deepEqual(missingFields({ mode: 0, items: [], fields }), ['to']);
  assert.deepEqual(missingFields({ mode: 0, items: [], fields: { ...fields, to: 'Мездра' } }), []);
});

test('може да се избере всяка услуга от сайта', () => {
  assert.deepEqual(MODES.map(({ label }) => label), [
    'Хамали и транспорт',
    'Само хамали',
    'Само транспорт',
    'Товарни услуги',
    'Почистване и изхвърляне',
    'Кърти, чисти, извозва',
    'Строителство и ремонти',
  ]);
});

test('услугите на място искат един адрес вместо откъде и докъде', () => {
  const onSite = MODES.flatMap(({ label }, mode) => (missingFields({ ...EMPTY_QUOTE, mode }).includes('to') ? [] : [label]));
  assert.deepEqual(onSite, ['Почистване и изхвърляне', 'Кърти, чисти, извозва', 'Строителство и ремонти']);

  const quote = { mode: 6, items: [], fields: { from: 'ж.к. Дъбника', to: 'Мездра', floor: '4-ти', date: '2027-01-05' } };
  assert.deepEqual(missingFields(quote), []);
  assert.equal(fieldName(quote, 'from'), 'адрес');
  assert.equal(fieldName(EMPTY_QUOTE, 'from'), 'откъде');
  assert.equal(
    buildMessage(quote),
    'Здравейте! Търся строител за ремонт.\nАдрес: ж.к. Дъбника\nЕтаж: 4-ти\nКога: 5.01.2027 г.\nМоля за оферта.',
  );
});

test('toggle добавя подредено и маха', () => {
  assert.deepEqual(toggle([3], 1), [1, 3]);
  assert.deepEqual(toggle([1, 3], 3), [1]);
});

test('камионът побира пет вида товар', () => {
  assert.deepEqual(GOODS.map(({ label }) => label), ['Мебели', 'Покъщнина', 'Строителни материали', 'Дърва и пелети', 'Друго']);
});

test('докосване по камиона намира своята колона', () => {
  assert.equal(itemAt(2), null);
  assert.equal(itemAt(6), 0);
  assert.equal(itemAt(45), 3);
  assert.equal(itemAt(63), GOODS.length - 1);
  assert.equal(itemAt(70), null);
  assert.equal(clipFor(0), 'inset(21% 82.80% 33% 5.09%)');
  assert.equal(clipFor(4), 'inset(21% 36.64% 33% 50.20%)');
});

test('Viber адресът отваря чата с номера и пренася кирилица и нови редове', () => {
  const href = viberHref('+359887222602', 'Здравейте!\nТест & проба + още');
  assert.ok(href.startsWith('viber://chat?number=%2B359887222602&draft='));
  assert.equal(decodeURIComponent(href.split('draft=')[1] ?? ''), 'Здравейте!\nТест & проба + още');
});
