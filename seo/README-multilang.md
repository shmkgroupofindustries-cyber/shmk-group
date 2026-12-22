# Multilingual SEO / AI-SEO JSON-LD bundle

Languages: English, Hindi, Spanish, French, German, Arabic, Portuguese, Russian, Chinese (Simplified), Japanese.

## Folders
- `portfolio/lang/` - Shubham Kumar Verma portfolio (verma123.netlify.app)
- `shmk/lang/` - SHMK Group (shmkgroup.com)

Each language has `.json` (raw) and `.html` (ready to paste with the script tag). `hreflang.html` lists the alternate-language tags.

## How to use (important)
1. Create one real page per language, e.g. `/hi/index.html`, `/es/index.html`, with the visible text translated. Arabic pages need `<html lang="ar" dir="rtl">`.
2. Paste the matching JSON-LD into that language page only. Structured data must match the visible text of the page.
3. Paste `hreflang.html` tags into every language version so Google links them together.
4. Keep `@id` values unchanged. They identify the same entity across languages.
5. Add each language URL to `sitemap.xml` and submit it in Google Search Console.

## What is translated
Descriptions, job titles, slogans, division descriptions and the FAQ. Brand names, project names, URLs, phone and email stay unchanged on purpose.
