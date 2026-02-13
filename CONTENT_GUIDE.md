# CONTENT_GUIDE

This file explains where to edit copy/content without touching layout code.

## Primary Content File
- `src/content/site.ts`

Most website text and structured content live here, including:
- Brand name/tagline
- Home trust highlights
- Differentiators and method pillars
- Learning journey steps
- Teacher profiles
- Contact details and inquiry flow

## Fast Edits
- Brand name:
- `siteName`
- `siteShortName`

- Top-level messaging:
- `siteTagline`

- Home trust cards:
- `heroHighlights`
- `trustSignals`

- Teaching method explanation:
- `methodPillars`
- `learningJourney`
- `comparisonRows`
- `adaptiveLessonExamples`

- Teachers page:
- `teacherProfiles`
- `matchingSteps`

- Contact page:
- `contactDetails`
- `inquiryFlow`

## Teacher Profile Schema
Each profile in `teacherProfiles` uses:
- `name`
- `background`
- `strengths` (array)
- `interests` (array)

## Tone Rules
Before publishing copy updates, confirm:
- Calm, academically credible tone
- No aggressive sales language
- Method is explained clearly (not vague)
- Claims remain factual and supportable

## Localization Preparation (Future)
If multilingual content is added later:
- Keep `site.ts` as source for default English copy
- Add `site.zh.ts` (or `locales/`) when ready
- Keep the same key structure for all languages
