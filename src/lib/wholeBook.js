/**
 * One virtual chapter that is every verse of a book, in order.
 * Labels stay `capitol:verset` so a run can cross real chapter boundaries
 * without restarting the clock.
 */

/**
 * @param {string} bookName
 * @param {boolean} [lower]
 */
/**
 * The passage is every chapter currently in the app, not the chapters still missing.
 * Hidden when the book has a single chapter, because that chapter is the same passage.
 * @param {string[][] | null | undefined} chapters
 */
export function showAllChaptersChoice(chapters) {
  return !!(chapters && chapters.length > 1);
}

export function wholeBookLabel(_bookName, lower = false) {
  return lower ? 'toate capitolele' : 'Toate capitolele';
}

/**
 * How much of the book is in the app right now.
 * A later chapter or verse must not compete with a record set on the shorter text.
 * @param {string[][] | null | undefined} chapters
 * @returns {{ chapters: number, verses: number }}
 */
export function wholeBookScope(chapters) {
  const list = chapters || [];
  let verses = 0;
  for (let i = 0; i < list.length; i++) {
    verses += (list[i] && list[i].length) || 0;
  }
  return { chapters: list.length, verses };
}

/**
 * @param {number} n
 * @param {string} one
 * @param {string} many
 */
function counted(n, one, many) {
  if (n === 1) return '1 ' + one;
  if (n >= 20) return n + ' de ' + many;
  return n + ' ' + many;
}

/**
 * @param {string[][] | null | undefined} chapters
 */
export function wholeBookScopeText(chapters) {
  const scope = wholeBookScope(chapters);
  return (
    counted(scope.chapters, 'capitol', 'capitole') +
    ', ' +
    counted(scope.verses, 'verset', 'versete')
  );
}

/**
 * @param {string} bookName
 * @param {string[][] | null | undefined} chapters
 */
function scopeKey(bookName, chapters) {
  const scope = wholeBookScope(chapters);
  return bookName + ':' + scope.chapters + 'x' + scope.verses;
}

/**
 * Local history key for one timed pass through the whole book.
 * The chapter and verse counts are part of the key, so adding a chapter
 * starts a new record instead of racing the shorter text.
 * @param {string} bookName
 * @param {string[][] | null | undefined} chapters
 */
export function wholeBookRound(bookName, chapters) {
  return 'carte:' + scopeKey(bookName, chapters);
}

/**
 * Server leaderboard key for a competitive whole-book attempt.
 * @param {string} bookName
 * @param {string[][] | null | undefined} chapters
 */
export function wholeBookCompetitiveRound(bookName, chapters) {
  return 'homepage:' + scopeKey(bookName, chapters) + ':carte';
}

/**
 * @param {string[][] | null | undefined} chapters
 * @param {string[][] | null | undefined} verseRefs
 * @param {boolean} rolling continuous verse numbers (Psalm 119 stanzas)
 * @returns {{ verses: string[], labels: string[] }}
 */
export function flattenBook(chapters, verseRefs, rolling) {
  /** @type {string[]} */
  const verses = [];
  /** @type {string[]} */
  const labels = [];
  const list = chapters || [];
  let n = 0;
  for (let c = 0; c < list.length; c++) {
    const chapter = list[c] || [];
    const refs = verseRefs && verseRefs[c];
    for (let v = 0; v < chapter.length; v++) {
      n++;
      verses.push(chapter[v]);
      if (rolling) {
        labels.push(String(n));
      } else if (refs && refs[v]) {
        labels.push(refs[v]);
      } else {
        labels.push(c + 1 + ':' + (v + 1));
      }
    }
  }
  return { verses, labels };
}
