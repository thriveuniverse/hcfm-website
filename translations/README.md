# French translation workflow

The site is never translated automatically. Every French sentence is written or checked by a person and signed off before it appears.

## Order of work

1. **Glossary first.** Open `glossary.csv`. For each term, either accept `proposed_french` (type `agreed` in `decision`) or write the preferred term in `decided_french`. The French web addresses depend on four of these terms.
2. **Wait for the English to settle.** Translating a page and then changing its English means reviewing it twice.
3. **Export, translate, review, import**, one content file at a time:

   ```
   npm run i18n:export                  # every content file -> translations/fr/*.csv
   npm run i18n:export -- --open        # only rows that still need work
   npm run i18n:export -- --ns home     # one file (comma-separate for several)
   npm run i18n:export -- --sep ";"     # for French-language Excel
   npm run i18n:import -- translations/fr/home.csv
   npm run i18n:check                   # which French pages are live
   ```

## Working in the spreadsheet

| column  | what to do |
|---------|------------|
| key     | leave alone: it says where the text lives |
| status  | type `reviewed` when a row is signed off |
| english | leave alone |
| french  | the translation |
| notes   | anything for the other reviewer; ignored on import |
| hash    | leave alone: it detects if the English changes |

- Keep `**bold**`, `*italic*`, `[link text](/path)` and `{placeholders}` exactly as they are; translate only the words around them.
- Save as **CSV UTF-8**. Plain "CSV" from Excel damages accents; the import refuses such files.
- Empty French cells are skipped, so a partly done sheet can be imported safely.
- Type ordinary spaces before `: ; ? !` and inside « »: the import turns them into the correct non-breaking spaces. Only spacing changes, never words.
- Terms: follow `glossary.csv` (decisions) and `glossary-nuances.md` (why, and words to avoid).

## When a French page goes live

A French page is published only when **every** text block it uses has been signed off, including the shared header and footer (`common`). Until then:

- the live site shows no French page and no language switch for it;
- Netlify deploy previews show every French page, with English filling the gaps and search engines told not to index it.

If someone edits English that was already signed off, that French block becomes `stale`. The page stays live with the approved French, and `npm run i18n:check` lists the block for another look; `npm run i18n:export -- --open` puts it back in the spreadsheet.
