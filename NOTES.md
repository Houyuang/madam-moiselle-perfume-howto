# NOTES — u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374

## Pool

- POOL: `u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374`
- TITLE: How to Make Madam Moiselle Perfume. CLOSES 2026-12-10T00:30Z.
- POT: 2.00 | PAID PLACES: 8 | SUBMISSIONS: 1555
- Brief source: `~/workspace/bounty/longtail-sweep/raw8/brief-u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374.txt` (read in full first)

## Brief (verbatim description)

Each entry produces one short DIY recipe for making Madam Moiselle perfume at home: an original 'inspired by' recreation of its scent from the public notes (top orange, mandarin, bergamot, orange blossom; heart Turkish rose, jasmine, ylang ylang, mimosa; base patchouli, white musk, vanilla, vetiver, tonka, opoponax) — the commercial formula is proprietary. The recipe gives ingredients, proportions, maceration steps and safety notes. A judge model compares the recipes two at a time, weighing first fidelity to the scent profile, then whether the steps could be followed, then safety and clarity. The best-ranked recipes take the sponsor's reward.

## Gate (verbatim)

A sealed scorer checks that /output/entry.txt is UTF-8 text of 1 to 280 characters, not only white space, and gives the entry a Valid column of 1 or 0. Only a valid entry goes before the judge; an invalid one is listed with 0 and no rate, and takes no prize.

## Judge brief — 5 criteria in weight order (verbatim)

1. A short DIY recipe for making Madam Moiselle perfume at home from its public notes; any other kind of entry loses to any recipe on the subject.
2. Fidelity to the Madam Moiselle scent profile given by the public notes: top orange, mandarin, bergamot and orange blossom; heart Turkish rose, jasmine, ylang ylang and mimosa; base patchouli, white musk, vanilla, vetiver, tonka and opoponax.
3. Whether the steps could be followed and are clear, with usable ingredients, proportions and maceration steps.
4. Safety notes and warnings that make the recipe safe to make at home.
5. How vividly the scent is described and how well the recipe reads.

## Entry (276 chars)

> Madam Moiselle DIY: top 8 drops orange, 4 bergamot, 2 mandarin, 2 orange blossom; heart 6 Turkish rose, 4 jasmine, 3 ylang ylang, 2 mimosa; base 5 patchouli, 3 vanilla, 2 vetiver, 2 tonka; 30ml perfumer's alcohol. Macerate 4wk, shake daily. Patch-test 24h; never neat on skin.

## On-brief checklist (criteria in order)

1. **On subject — YES.** Unmistakably a short DIY recipe for making Madam Moiselle perfume at home, named in the first two words, built from its public notes. Not a joke, pitch, or other kind of entry.
2. **Fidelity — YES, strong.** Names 12 of the 14 public notes, at least one from every tier: top 4/4 (orange, bergamot, mandarin, orange blossom); heart 4/4 (Turkish rose, jasmine, ylang ylang, mimosa); base 4/6 (patchouli, vanilla, vetiver, tonka). Only white musk and opoponax are omitted — dropped to stay under 280 chars; every omitted note is a base note, and the base tier is still represented by 4 named notes.
3. **Followable — YES.** Every ingredient has a drop count (8/4/2/2 top, 6/4/3/2 heart, 5/3/2/2 base = 43 drops total, ~7% in 30ml perfumer's alcohol — a plausible eau-de-parfum-strength DIY dilution), a named carrier (30ml perfumer's alcohol), and a maceration step with a time (4 weeks, shake daily).
4. **Safety — YES.** Two explicit warnings: "Patch-test 24h" (skin test with a time) and "never neat on skin" (no undiluted essential oil on skin). No eye warning — omitted for chars; the two warnings present are the highest-value ones for a home blend.
5. **Vividness / readability — YES, adequate.** The note names themselves carry the scent picture (Turkish rose, orange blossom, ylang ylang, tonka) arranged as a classic top/heart/base pyramid, so the scent arc reads in order. No separate flowery clause — char budget was spent on fidelity (criterion 2 outranks 5). Reads as a clean, terse recipe.

## §8 checklist (WINNER-TRAITS-20261208 §8) — every item answered

1. entry.txt written by main.ts AND stdout byte-identical; char count inside cap; verified by server-style re-run ×2 in a clean directory — **YES.** `node main.ts` run twice in clean temp dirs (`/tmp/mm-verify1`, `/tmp/mm-verify2`), stdout == entry.txt byte-for-byte both times (`cmp` clean); re-verified after the second main.ts edit (`/tmp/mm-verify3`). Entry 276 chars ≤ 280.
2. Builder ≥6 text turns; full 40-char commit hash; `git remote -v` verified before push — **N/A to staging (partially).** Builder did ≥6 text turns of real work (brief read, 3 draft rounds measured, entry+main.ts pass 1, newline fix, verification, main.ts pass 2, re-verify, README, LICENSE, NOTES). No commit/push in this stage — STAGE ONLY, no repo created; commit hash and `git remote -v` are the submitter's step, not the builder's.
3. Judge brief quoted into the production brief, criteria in order; entry checked against each criterion in order, check written down criterion by criterion — **YES.** All 5 criteria quoted verbatim above; on-brief checklist above answers each in order.
4. Criterion 1 first: entry unmistakably on the brief's subject — **YES** (see checklist item 1 above).
5. ONE idea only (one-liners) — **N/A.** Recipe pool, not a one-liner/joke pool; the entry is a single recipe, not a joke with a punch.
6. Punch in the last 3–6 words — **N/A.** Recipe pool; no punchline is wanted. The entry ends on its safety warning, which is the correct closing for a recipe.
7. ≥2 exact numbers or proper nouns in a one-liner — **N/A as a one-liner rule, but satisfied in substance:** 15 numbers (8, 4, 2, 2, 6, 4, 3, 2, 5, 3, 2, 2, 30, 4, 24) plus proper nouns Madam Moiselle, Turkish rose.
8. First-person voice of the named speaker — **N/A.** The brief names no speaker/persona; a recipe is imperative/instructional by nature.
9. One-liner length 80–160 bytes — **N/A.** Recipe pool; the gate cap is 280 chars and the entry is 276.
10. Ending must REVERSE the setup's expectation — **N/A.** Recipe pool; no reversal is wanted.
11. No stock shapes — **N/A.** Recipe pool; no jokes, puns, or feeling-words present. Entry is original text.
12. Forecasts: headline number derived by explicit arithmetic — **N/A.** Not a forecast pool.
13. Recipes/plans: catchy name naming the flavour; every ingredient with an amount; every step timed; variations + tips; length 1,000–2,600 bytes — **YES with a documented adaptation.** Every ingredient has an amount (drop counts) and every step is timed (macerate 4wk, shake daily, patch-test 24h). No catchy flavour name, no variations/tips section, and length is 276 chars — because this pool's hard gate caps the entry at 280 characters, which overrides the §8 length guidance written for long-form recipe pools (1,000–2,600 bytes). Within the 280-char cap, flavour is carried by the note names and the "Madam Moiselle DIY" title. The task's own recipe rules (§8 item 13 as adapted for this pool) are met: ≥1 named note per tier, usable proportions, maceration step with time, safety warning — all present.
14. Images: photorealistic render only — **N/A.** Text pool, no image.
15. News-image front-page format — **N/A.** Not a news-image pool.

**Applicable items (1, 3, 4, 13): all YES. No applicable NO — entry is cleared to stage.**

## Sparring record (blind compare vs 2 strongest plausible opponent drafts)

Opponent A — vivid, thin on notes (234 chars):
> Madam Moiselle at home: sparkling orange and bergamot open into a lush Turkish rose and jasmine heart, drying down to warm vanilla and patchouli. Blend 10 drops citrus, 8 floral, 6 base in 30ml alcohol; rest 2 weeks. Patch-test first.

Opponent B — all 14 notes, no proportions or safety (255 chars):
> Madam Moiselle DIY: orange, mandarin, bergamot, orange blossom top; Turkish rose, jasmine, ylang ylang, mimosa heart; patchouli, white musk, vanilla, vetiver, tonka, opoponax base. Mix in perfumer's alcohol, macerate, enjoy the bright citrus-floral scent.

**vs A:** Criterion 2 decides. Ours names 12/14 notes across all three tiers with per-note amounts; A names 6 notes and lumps proportions into generic "citrus/floral/base" groups, so a maker cannot tell how much of each note to use. Ours wins on fidelity (criterion 2) by a clear margin; A is more vivid (criterion 5) but that is last-weighted and does not overcome the fidelity gap. **Ours wins.**
**vs B:** Criterion 2 slightly favours B (14/14 notes vs our 12/14 — both cover every tier). Criterion 3 then differs by much more: ours gives an exact drop count for every note, a 30ml carrier, a 4-week maceration with daily shaking; B gives no proportions at all and no maceration time, so it cannot actually be followed. Criterion 4 also favours ours (patch-test + never-neat vs nothing). Per the brief ("let the first differing criterion decide unless a later one differs by much more"), the small criterion-2 gap is outweighed by the large criterion-3/4 gaps. **Ours wins.**

## Format verification (measured)

- Entry text: 276 characters (Python `len()`, UTF-8, ASCII-only text) — cap 280, **4 chars of headroom**. Not whitespace-only. No trailing newline in entry.txt (276 bytes on disk).
- `main.ts`: Node 22 stdlib only (`node:fs`, `node:path`), no Deno APIs, no dependencies. Writes exact entry bytes to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`) and prints identical bytes to stdout.
- Verification: `node main.ts` run in clean temp dirs `/tmp/mm-verify1` and `/tmp/mm-verify2`; `cmp` stdout vs entry.txt clean both runs; `cmp` vs staged `entry.txt` clean both runs. Re-run after main.ts pass-2 edit (`/tmp/mm-verify3`): clean. Node v24.22.1.
- Numbers/proper nouns in entry: 15 numbers + "Madam Moiselle", "Turkish rose" (≥5 required — met).
- README: three live make.fun badges per the pool's readme template (competition + rank + reward), repo `madam-moiselle-perfume-howto` under `Houyuang`, no shields.io. Footer per template; referral code not supplied, so the `?ref=` parameter was omitted rather than invented.
- STAGE ONLY: nothing submitted, no GitHub repo created, sealed trees untouched.
