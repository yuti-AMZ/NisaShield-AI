# NisaShield AI

NisaShield AI offers two reverse-image-search paths. It does **not** identify a
person in different photos or detect AI-generated/altered images that reuse
only their face.

## Run locally

From this directory:

```bash
npm install
cp .env.example .env.local
```

For local photo uploads, Google Cloud Vision Web Detection needs a Google Cloud
project with the Vision API enabled, billing configured, and an API key
restricted to that API. Put the key in `.env.local`:

```dotenv
GOOGLE_CLOUD_VISION_API_KEY=your-key-here
```

For an image that is already publicly available at a direct HTTPS URL, create a
ScrapingBee API key and add it too:

```dotenv
SCRAPINGBEE_API_KEY=your-scrapingbee-api-key
```

ScrapingBee advertises 1,000 free trial credits; this is a trial allowance, not
a recurring free plan. See [ScrapingBee pricing](https://www.scrapingbee.com/pricing/).
Its Google Lens API requires a publicly reachable image URL. The URL is sent to
ScrapingBee, which retrieves/searches that image with Google Lens. NisaShield AI
does not upload local photo files to ScrapingBee or host them for you.

Keep both keys server-side; never add a `NEXT_PUBLIC_` prefix or commit
`.env.local`. Then run:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

- **Search selected photos:** Add 2–3 JPEG, PNG, or WebP photos (up to 5 MB
  each), accept the disclosure, then search. The server forwards the selected
  image bytes to Google Cloud Vision Web Detection. NisaShield AI does not
  write those photos to disk or a database.
- **Search by image URL:** Enter an image's existing public HTTPS URL, accept
  the separate disclosure, then search with ScrapingBee Google Lens. Do not
  make a sensitive or private photo public just to use this option. This
  requires `SCRAPINGBEE_API_KEY`.

## What the results mean

- Google Web Detection returns full and partial image matches from its indexed
  public web. Google Lens returns visual matches for the supplied public URL.
- A “full” or visual result is not a cryptographic guarantee that two image
  files are identical. Review the linked page and image yourself.
- A provider's relevance score is not a probability that a result is correct.
  Review the linked page yourself.
- No returned results means Google did not return a match from its index. It
  does **not** prove the photo is nowhere online; unindexed pages and other
  search systems may not be covered.
- This searches for copies of the submitted image. It does not match faces
  across different photos and cannot detect a new AI-generated image using only
  the same person's face.
- Submitted photos are sent to Google for analysis. Google Cloud's terms and
  data-handling policies apply. Do not upload a photo unless you have permission
  and are comfortable with that transfer.

`POST /api/scan` uses `GOOGLE_CLOUD_VISION_API_KEY` for uploaded photos.
`POST /api/lens` uses `SCRAPINGBEE_API_KEY` for a public HTTPS image URL.
`POST /api/report` prepares an editable draft for a result's source page. It
does not identify the site's reporting form or submit anything. The user must
review the page, find its reporting channel, and take any next step themselves.

Before deploying this endpoint publicly, add authentication and rate limiting,
set a Cloud Vision quota/budget alert, and keep the API key restricted to the
Vision API. Otherwise, other people could consume the project's API quota.
