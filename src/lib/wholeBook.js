/**
 * One virtual chapter that is every verse of a book, in order.
 * Labels stay `capitol:verset` so a run can cross real chapter boundaries
 * without restarting the clock.
 */

/**
 * @param {string} bookName
 * @param {boolean} [lower]
 */
export function wholeBookLabel(bookName, lower = false) {
  const label = /psalm/i.test(bookName || '') ? 'Tot psalmul' : 'Toată cartea';
  if (!lower) return label;
  return label.charAt(0).toLowerCase() + label.slice(1);
}

/**
 * Local history key for one timed pass through the whole book.
 * Competitive scores use the page's own round key instead.
 * @param {string} bookName
 */
export function wholeBookRound(bookName) {
  return 'carte:' + bookName;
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
