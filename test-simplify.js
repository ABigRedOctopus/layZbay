const assert = require('assert');
const { simplifyCardTitle } = require('./simplify.js');

const CASES = [
  [
    'Brayden Point 2025-26 Upper Deck Series 2 Hockey Retro Young Guns UD Exclusives Parallel Achievements YGAE-17',
    'Brayden Point Retro Young Guns Exclusives',
  ],
  [
    'Sam Dickinson 2025-26 Credentials Hockey Acetate Debut Ticket Access Auto Parallel',
    'Sam Dickinson Credentials Acetate Debut Ticket Access Auto',
  ],
  [
    "Conor Geekie 2024 Team Canada Juniors Auto Patch Parallel - Men's U-20 - Tier 1, 15",
    'Conor Geekie Team Canada Juniors Auto Patch',
  ],
  [
    'Bergen Reilly Upper Deck World of Sports Vol. II Big Names on Campus Auto Parallel, BNC-BR',
    'Bergen Reilly World of Sports Big Names on Campus Auto',
  ],
  [
    'Neal Shipley TGL presented by SoFi - Season 2 Gold Auto Parallel, 9',
    'Neal Shipley TGL Season 2 Gold Auto',
  ],
];

for (const [input, want] of CASES) {
  assert.strictEqual(simplifyCardTitle(input), want, `\n  in:   ${input}\n  want: ${want}\n  got:  ${simplifyCardTitle(input)}`);
}

// ", 7" is the card's number in the set, not serial numbering
assert.strictEqual(
  simplifyCardTitle('Brady Tkachuk 2025-26 Credentials Hockey Base Set, 7'),
  'Brady Tkachuk Credentials Base Set',
);

// serial numbering is not in ePack titles but is in eBay ones, and it identifies the parallel
assert.strictEqual(
  simplifyCardTitle('Sam Dickinson Credentials  Acetate Debut Ticket Access Auto /99'),
  'Sam Dickinson Credentials Acetate Debut Ticket Access Auto /99',
);

// stripping must never hand back an empty query
assert.strictEqual(simplifyCardTitle('2025-26 Hockey Parallel'), '2025-26 Hockey Parallel');

console.log(`ok - ${CASES.length + 3} cases`);
