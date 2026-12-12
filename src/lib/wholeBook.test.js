import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { chapters, verseRefs } from '../data/verses_izbanda.js';
import { flattenBook, wholeBookLabel, wholeBookRound } from './wholeBook.js';

describe('wholeBookLabel', () => {
  it('names a bible book and a psalm differently', () => {
    assert.equal(wholeBookLabel('Evrei'), 'Toată cartea');
    assert.equal(wholeBookLabel('Evrei', true), 'toată cartea');
    assert.equal(wholeBookLabel('Psalmul 119'), 'Tot psalmul');
    assert.equal(wholeBookLabel('Psalmul 119', true), 'tot psalmul');
  });
});

describe('wholeBookRound', () => {
  it('keeps a whole-book attempt apart from a chapter round', () => {
    assert.equal(wholeBookRound('Romani'), 'carte:Romani');
  });
});

describe('flattenBook', () => {
  it('concatenates chapters and labels each verse capitol:verset', () => {
    const flat = flattenBook([['a', 'b'], ['c']], null, false);
    assert.deepEqual(flat.verses, ['a', 'b', 'c']);
    assert.deepEqual(flat.labels, ['1:1', '1:2', '2:1']);
  });

  it('keeps crossing refs when a portion is not one chapter', () => {
    const flat = flattenBook(chapters['1 Petru'], verseRefs['1 Petru'], false);
    assert.equal(flat.verses.length, 25 + 25 + 28 + 27);
    assert.equal(flat.labels[0], '1:1');
    assert.equal(flat.labels[24], '1:25');
    assert.equal(flat.labels[25], '2:1');
    assert.equal(flat.labels[50], '3:1');
    assert.equal(flat.labels[71], '3:22');
    assert.equal(flat.labels[72], '4:1');
    assert.equal(flat.labels[flat.labels.length - 1], '5:14');
    assert.equal(flat.verses[72], chapters['1 Petru'][2][22]);
  });

  it('numbers a rolling book from 1 across stanzas', () => {
    const flat = flattenBook(
      [
        ['a', 'b'],
        ['c', 'd', 'e']
      ],
      [['9:1', '9:2']],
      true
    );
    assert.deepEqual(flat.labels, ['1', '2', '3', '4', '5']);
  });
});
