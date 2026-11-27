# Leafwise

A symptom-based field guide for crop diseases. The user picks a plant, answers
questions about what they can see, and gets three ranked likely diseases with a
confidence level. The best match opens into an explanation, organic and chemical
treatment steps, prevention, and guidance on when to call an expert.

No camera, no upload, no account. English and Hindi.

## Running it

```bash
bun install
bun run dev        # http://127.0.0.1:3000
bun run build
bun run typecheck
```

Next.js 15 (App Router), TypeScript, Tailwind CSS. If `bun` is not on your PATH,
use the Bun that ships with the desktop app.

## Folder structure

```
app/                  routes: home, /diagnose, /result, /library
components/           header, footer, wizard, result and library views
lib/
  types.ts            domain types (disease schema mirrored in TypeScript)
  options.ts          the fixed symptom vocabulary and its labels
  data.ts             loads every JSON file in data/diseases/
  diagnose.ts         the only scoring entry point: diagnose(input)
  i18n.tsx            dictionary + language provider (English, Hindi)
data/diseases/        one JSON file per plant
```

## Diagnosis model

`lib/diagnose.ts` exports one function:

```ts
diagnose(input: DiagnosisInput): DiagnosisResult
```

It scores only the diseases of the chosen plant. Each field is compared with an
F1 overlap (so both missed and invented symptoms reduce the score) and weighted:

| Field | Weight |
| --- | --- |
| appearance | 4 |
| locations | 3 |
| colours / weather | 2 |
| spread | 1.5 |
| watering | 1 |

If none of the selected plant parts appear in a disease, its score is multiplied
by 0.55 — a disease has to explain where the problem is. Words in the optional
free-text box add at most 0.075 (a nudge, never the deciding factor). Scores map
to `high` (≥ 0.62), `moderate` (≥ 0.42), `low` (≥ 0.24) and `weak`. The result is
marked confident at ≥ 0.4; below that the UI shows a "no confident match" state
with the closest candidates.

Because the UI only calls `diagnose()`, the matcher can be replaced by an LLM or
ML model without touching any component. Keep the input and result shapes.

## Disease data schema

One file per plant in `data/diseases/`. Every human-readable string is
`{ "en": "...", "hi": "..." }`.

```jsonc
{
  "plant": {
    "id": "tomato",                       // slug used in URLs
    "name": { "en": "Tomato", "hi": "टमाटर" },
    "scientificName": "Solanum lycopersicum",
    "family": { "en": "Nightshade family", "hi": "सोलेनेसी परिवार" },
    "intro": { "en": "...", "hi": "..." }
  },
  "diseases": [
    {
      "id": "tomato-early-blight",        // unique across the whole app
      "name": { "en": "Early blight", "hi": "..." },
      "pathogen": { "en": "Fungus · Alternaria solani", "hi": "..." },
      "type": "fungal",                   // fungal | bacterial | viral | oomycete
      "severity": "moderate",             // mild | moderate | serious
      "summary": { "en": "...", "hi": "..." },   // what it is
      "causes": { "en": "...", "hi": "..." },    // why it happens
      "symptoms": {
        "locations": ["leaves", "stem"],  // leaves | stem | fruit | roots
        "appearance": ["spots", "yellowing"],
        // spots | yellowing | wilting | powder | curling | holes
        "colours": ["brown", "black"],    // brown | black | yellow | white | orange | grey
        "spread": "moderate",             // slow | moderate | fast
        "weather": ["warm-humid"],        // cool-wet | warm-humid | hot-dry | mild
        "watering": ["overhead"]          // overhead | base | rain-fed | irregular
      },
      "treatment": {
        "organic": [{ "en": "...", "hi": "..." }],
        "chemical": [{ "en": "...", "hi": "..." }]
      },
      "prevention": [{ "en": "...", "hi": "..." }],
      "expertHelp": { "en": "...", "hi": "..." }
    }
  ]
}
```

Rules the app relies on:

- Keep `symptoms` values inside the vocabulary in `lib/options.ts`; unknown
  values are ignored by the scorer.
- `locations`, `appearance`, `colours`, `weather`, `watering` must be non-empty
  arrays. `spread` is one value.
- Treatment lists and prevention should each have at least one entry, and the
  organic and chemical lists must stay separate.
- Use plain sentences, not marketing language. Chemical entries should name a
  real active ingredient and say to follow the label.

## Adding a disease to an existing plant

1. Open the plant's JSON file, e.g. `data/diseases/tomato.json`.
2. Add an object to its `diseases` array using the schema above. Give it a new
   unique `id`.
3. Match its `symptoms` to the fixed vocabulary — this is what the scorer reads.
4. Run `bun run typecheck` and reload `/library`; the disease appears
   automatically.

No TypeScript or component changes are needed. `lib/data.ts` imports the five
seed files statically so the bundle stays small and works on slow connections.

## Adding a new plant

1. Create `data/diseases/<plant>.json` with a `plant` block and at least one
   disease (three is the house style).
2. Import it in `lib/data.ts` and add it to `FILES`. The home crop index, the
   wizard's plant step and the library all read from that list.
3. Optionally add a line icon for the crop — currently the plant step uses
   typography rather than per-crop icons.
4. Run the app and complete one diagnosis for the new crop.

## Language

`lib/i18n.tsx` holds a flat English dictionary and a Hindi dictionary with the
same keys. `t("key")` returns UI copy; `L({ en, hi })` returns data copy. The
toggle in the header stores the choice in `localStorage` and updates
`<html lang>`. Disease content is translated in the JSON files, not in the
dictionary, so translations stay next to the facts.

When adding a UI string: add it to both dictionaries or TypeScript will report
the missing Hindi key.

## Notes

- The result page is driven by query parameters, so a diagnosis can be revisited
  with browser back and reloaded without losing answers.
- Leafwise is guidance, not a lab diagnosis. The disclaimer on the result page
  is intentional; keep it there.
