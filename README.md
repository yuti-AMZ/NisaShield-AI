# NisaShield AI

A prototype for checking whether copies of selected photos appear in public,
search-indexed images, and preparing a report draft for a result.

NisaShield searches for copies of the submitted image. It does **not** identify
a person across different photos or detect AI-generated or altered images that
reuse only their face.

## What it does

- **Search selected photos:** Submit 2–3 JPEG, PNG, or WebP images (up to 5 MB
  each) for Google Cloud Vision Web Detection to find possible full or partial
  image matches.
- **Search an image URL:** Search an existing, publicly accessible HTTPS image
  URL with Google Lens through ScrapingBee.
- **Prepare a report draft:** Review a result and create an editable draft.
  NisaShield does not submit reports for you.
- **Preview example results:** Explore clearly labeled sample results without
  performing a real image search.

## Privacy and limitations

Uploaded images are sent to Google for analysis. For URL searches, the image
must already be publicly accessible; ScrapingBee retrieves it to run the
search. NisaShield does not save submitted photos to disk or a database.

Results depend on provider indexes and are not proof that an image is or is not
online. Review matched pages yourself. See the [app README](./nisa-shield/README.md)
for provider details, data handling, setup, and deployment cautions.

## Run locally

```bash
cd nisa-shield
npm install
cp .env.example .env.local
```

Add the API keys for the search methods you want to use to `.env.local`, then
start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For API-key setup and
provider requirements, read the [app README](./nisa-shield/README.md).

## Project structure

```text
nisa-shield/
├── src/
│   ├── lib/          # Shared types and user preferences
│   ├── pages/        # App pages and API routes
│   └── styles/       # Global styles
├── .env.example      # Server-side API key names
└── README.md         # Detailed setup and limitations
```
