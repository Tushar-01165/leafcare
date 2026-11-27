# Leafwise

Leafwise is a symptom-only crop disease field guide built with Next.js (App Router), TypeScript, and Tailwind CSS. Farmers and growers select a crop, answer four short visual/weather questions, optionally add notes in their own words, and receive ranked disease matches with organic and chemical care steps in English and Hindi.

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

For a production build and type check:

```bash
npm run typecheck
npm run build
npm run start
```

## Project Structure

- `app/` — Four focused App Router pages (`/` Home, `/diagnose`, `/result`, `/library`)
- `components/` — UI components (`DiagnoseWizard`, `ResultView`, `LibraryView`, `DiseaseCareGuide`, `SiteHeader`, `LanguageProvider`)
- `lib/diseases.ts` — Dynamically loads every `*.json` file in `data/diseases/`
- `lib/diagnose.ts` — Single-function symptom scorer (`diagnose(input, catalog)`), isolated so it can later be replaced by an LLM or ML model without changing the UI
- `lib/i18n.ts` — English (default) and Hindi UI strings
- `data/diseases/` — One JSON file per crop (`tomato.json`, `potato.json`, `rice.json`, `wheat.json`, `chili.json`)

---

## Adding a New Plant or Disease (No Code Changes Required)

All disease knowledge lives in `data/diseases/*.json`. `lib/diseases.ts` reads every `.json` file in that folder automatically on the server.

### Option A: Add a disease to an existing crop

Open the crop's file (for example, `data/diseases/tomato.json`) and append a new object to its `"diseases"` array.

### Option B: Add a new crop

Create a new file in `data/diseases/`, such as `data/diseases/maize.json`, following this structure:

```json
{
  "plant": {
    "id": "maize",
    "name": {
      "en": "Maize",
      "hi": "मक्का"
    },
    "scientificName": "Zea mays",
    "note": {
      "en": "Optional scouting tip shown in metadata.",
      "hi": "वैकल्पिक निरीक्षण सुझाव।"
    }
  },
  "diseases": [
    {
      "id": "maize-turcicum-blight",
      "name": {
        "en": "Turcicum Leaf Blight",
        "hi": "टर्सिकम पत्ती झुलसा"
      },
      "scientificName": "Exserohilum turcicum",
      "category": "fungal",
      "symptoms": {
        "parts": ["leaves"],
        "appearances": ["spots", "yellowing"],
        "colors": ["brown", "white_gray"],
        "spreadSpeed": ["moderate", "fast"],
        "conditions": ["humid_rainy", "cool_damp"],
        "keywords": {
          "en": ["cigar shaped", "spindle", "long gray lesion"],
          "hi": ["सिगार जैसे धब्बे", "लंबे भूरे धब्बे"]
        }
      },
      "overview": {
        "en": "Plain-language explanation of what the disease is and why it occurs.",
        "hi": "यह रोग क्या है और क्यों होता है इसका सरल विवरण।"
      },
      "treatments": {
        "organic": {
          "en": ["Step 1...", "Step 2..."],
          "hi": ["कदम 1...", "कदम 2..."]
        },
        "chemical": {
          "en": ["Step 1...", "Step 2..."],
          "hi": ["कदम 1...", "कदम 2..."]
        }
      },
      "prevention": {
        "en": ["Tip 1...", "Tip 2..."],
        "hi": ["उपाय 1...", "उपाय 2..."]
      },
      "seekExpertHelp": {
        "en": "Clear guidance on when to contact a local agronomy extension officer.",
        "hi": "कब नजदीकी कृषि विज्ञान केंद्र या विशेषज्ञ से संपर्क करें।"
      }
    }
  ]
}
```

### Allowed Controlled Vocabulary Values

Use these exact keys inside `"symptoms"` and `"category"` so the diagnosis scorer matches accurately:

- `category`: `"fungal"` | `"bacterial"` | `"viral"` | `"pest"`
- `symptoms.parts`: `"leaves"` | `"stem"` | `"fruit"` | `"roots"`
- `symptoms.appearances`: `"spots"` | `"yellowing"` | `"wilting"` | `"powdery_coating"` | `"curling"` | `"holes"`
- `symptoms.colors`: `"brown"` | `"yellow"` | `"black"` | `"white_gray"` | `"orange_rust"` | `"green_mottled"`
- `symptoms.spreadSpeed`: `"slow"` | `"moderate"` | `"fast"`
- `symptoms.conditions`: `"humid_rainy"` | `"cool_damp"` | `"hot_dry"` | `"overwatered"` | `"normal"`

Once saved, the new crop or disease appears immediately in **Diagnose**, **Result**, and **Library**.
