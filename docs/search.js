// BM25 over short passages. Index once and reuse it for each question.
const ignored = new Set(("a an and are as at be by can did do does for from has have he his how i in is it me of on or s she tell that the their this to was what when where which with you your").split(" "));
function tokens(text) {
  return (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [])
    .filter(word => !ignored.has(word))
    .map(word => word.length > 4 && word.endsWith("s") && !word.endsWith("ss") ? word.slice(0,-1) : word);
}
function buildSearch(passages) {
  // Profile-specific exclusions must never hide terms in user PDFs.
  const profileMode = passages.some(item => item.tags);
  const generic = new Set(['work','worked','use','used','using','does','done']);
  const frequencies = new Map();
  const index = passages.map(item => {
    const words = tokens([item.title, item.tags, item.text].join(" "));
    const counts = new Map();
    for (const word of words) counts.set(word, (counts.get(word) || 0) + 1);
    for (const word of counts.keys()) frequencies.set(word, (frequencies.get(word) || 0) + 1);
    return {item, counts, length: words.length};
  });
  const average = index.reduce((sum, row) => sum + row.length, 0) / index.length || 1;
  return question => {
    let terms = [...new Set(tokens(question))];
    if (profileMode) terms = terms.filter(word => !generic.has(word));
    if (profileMode && terms.length > 1) {
      // Names alone should not turn an unsupported question into a biography.
      for (const name of ["abdul","bari","siddiqua"]) {
        if (terms.includes(name) && terms.length > 1) terms.splice(terms.indexOf(name), 1);
      }
    }
    const results = [];
    for (const {item, counts, length} of index) {
      let score = 0;
      for (const term of terms) {
        const tf = counts.get(term);
        if (!tf) continue;
        const df = frequencies.get(term);
        const idf = Math.log(1 + (index.length - df + 0.5) / (df + 0.5));
        score += idf * tf * 2.2 / (tf + 1.2 * (0.25 + 0.75 * length / average));
      }
      if (score) results.push({score, item});
    }
    return results.sort((a,b) => b.score - a.score).slice(0,3).map(hit => hit.item);
  };
}
if (typeof module !== "undefined") module.exports = buildSearch;
