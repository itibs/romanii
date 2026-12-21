import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { chapters as bible } from '../data/verses.js';
import { chapters, verseRefs } from '../data/verses_izbanda.js';
import {
  flattenBook,
  wholeBookCompetitiveRound,
  showAllChaptersChoice,
  wholeBookLabel,
  wholeBookRound,
  wholeBookScopeText
} from './wholeBook.js';

describe('wholeBookLabel', () => {
  it('names the chapters that are in the app, not the whole biblical book', () => {
    assert.equal(wholeBookLabel('Evrei'), 'Toate capitolele');
    assert.equal(wholeBookLabel('Evrei', true), 'toate capitolele');
    assert.equal(wholeBookLabel('Psalmul 119'), 'Toate capitolele');
  });

  it('hides the choice when the book is a single chapter', () => {
    assert.equal(showAllChaptersChoice([['doar']]), false);
    assert.equal(showAllChaptersChoice([['a'], ['b']]), true);
    assert.equal(showAllChaptersChoice([]), false);
  });
});

describe('wholeBookRound', () => {
  const twelve = [['a', 'b'], ['c']];
  const thirteen = twelve.concat([['d']]);

  it('includes how many chapters and verses are in the book now', () => {
    assert.equal(wholeBookRound('Evrei', twelve), 'carte:Evrei:2x3');
    assert.equal(wholeBookCompetitiveRound('Evrei', twelve), 'homepage:Evrei:2x3:carte');
    assert.equal(wholeBookScopeText(twelve), '2 capitole, 3 versete');
  });

  it('starts a new record when a chapter is added', () => {
    assert.notEqual(wholeBookRound('Evrei', twelve), wholeBookRound('Evrei', thirteen));
    assert.notEqual(
      wholeBookCompetitiveRound('Evrei', twelve),
      wholeBookCompetitiveRound('Evrei', thirteen)
    );
    assert.equal(wholeBookScopeText(thirteen), '3 capitole, 4 versete');
  });

  it('scopes Hebrews to the chapters included now', () => {
    assert.equal(wholeBookScopeText(bible['Evrei']), '13 capitole, 303 de versete');
    assert.equal(wholeBookCompetitiveRound('Evrei', bible['Evrei']), 'homepage:Evrei:13x303:carte');
  });

  it('counts twenty or more with de', () => {
    const chapters = Array.from({ length: 12 }, () => Array.from({ length: 24 }, () => 'v'));
    assert.equal(wholeBookScopeText(chapters), '12 capitole, 288 de versete');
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
