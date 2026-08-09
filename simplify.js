// Strips a card listing title down to: player, product, insert/parallel, auto, serial.
// ponytail: word-list heuristic, not a parser. When a search misses, edit the lists below.
// Upgrade path is a real set database, and only if the lists stop scaling.

// Trailing card numbers, i.e. position in the set: ", 7" / ", BNC-BR" / " YGAE-17".
// A comma segment with no lowercase is always a code; a bare number needs the comma
// so "Season 2" survives. Serial numbering ("/99") is a different thing and is kept:
// ePack titles never carry it, but eBay listings do.
const TRAILING_CODE = [
  /,\s*[^a-z,]{1,15}\s*$/,
  /\s+[A-Z]{2,}[-#]?\d+[A-Z]*\s*$/,
];

const NOISE = [
  /\bpresented by [\w'&.-]+/gi,              // "TGL presented by SoFi"
  /\b(19|20)\d{2}(\s*[-/]\s*\d{2,4})?\b/g,   // 2024, 2025-26
  /\b(upper deck|ud|panini|topps|fleer|donruss|leaf)\b/gi,
  /\b(hockey|basketball|football|baseball|soccer|golf|racing|wrestling|volleyball|tennis|boxing|mma|ufc)\b/gi,
  /\bseries \d+\b/gi,
  /\bvol\.?\s*[ivxl]+\b/gi,
  /\btier \d+\b/gi,
  /\b(men|women)'s\b/gi,
  /\bu-?\d{2}\b/gi,
  /\b(parallel|variation|achievements)s?\b/gi,
];

function simplifyCardTitle(text) {
  let s = String(text).trim();

  for (const re of TRAILING_CODE) s = s.replace(re, '');

  s = s.replace(/\s+[-–—]\s+/g, ' '); // " - " only ever separates qualifiers here

  for (const re of NOISE) s = s.replace(re, ' ');

  s = s.replace(/\s+/g, ' ').replace(/^[\s,-]+|[\s,-]+$/g, '');

  return s || String(text).trim(); // never hand back an empty search
}

if (typeof module !== 'undefined') module.exports = { simplifyCardTitle };
