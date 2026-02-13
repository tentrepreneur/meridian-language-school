# TASKLIST — Online Language School MVP (Codex Workflow)

Use this checklist to build the project end-to-end with Codex.

## 0. Project Setup
- [x] Confirm stack choice (recommended: Next.js + TypeScript + Tailwind).
- [x] Initialize project in this repo.
- [x] Add basic scripts (`dev`, `build`, `lint`, `typecheck`).
- [x] Add `.editorconfig`, `.gitignore`, and base `README` update.

### Done when
- Project runs locally with `npm run dev`.
- Lint/typecheck pass.

## 1. Information Architecture
- [x] Define final MVP pages:
  - Home
  - Teaching Method
  - Teachers
  - Contact
- [x] Define top nav and footer structure.
- [x] Define content sections for each page before styling.

### Done when
- Every page has clear section headings and draft content blocks.

## 2. Brand Direction (Premium, Academic, Human)
- [x] Create design tokens (colors, spacing, radius, shadows).
- [x] Choose typography pairing aligned to brief (non-generic).
- [x] Define reusable layout primitives (`Container`, `Section`, `PageHeader`).
- [x] Define button/link styles with restrained CTAs.

### Done when
- Visual system is consistent across all pages.
- Design feels high-end, calm, and readable.

## 3. Home Page
- [x] Build hero with clear positioning.
- [x] Add concise “who it’s for” block.
- [x] Add high-level methodology summary.
- [x] Add trust/credibility block (TEFL, 1-to-1, structured method).
- [x] Add non-aggressive paths to deeper pages.

### Done when
- A first-time visitor can understand audience + edge in <15 seconds.

## 4. Teaching Method Page (Core Page)
- [x] Explain structured methodology clearly.
- [x] Explain adaptive, interest-led lesson examples.
- [x] Explain professor co-development (academic credibility).
- [x] Add explicit contrast vs traditional textbook classes.
- [x] Keep tone calm, scholarly, warm.

### Done when
- Method is specific, believable, and non-generic.

## 5. Teachers Page
- [x] Create equal-weight teacher cards (no hierarchy).
- [x] Include for each teacher:
  - Background
  - Teaching strengths
  - Interests/conversation areas
- [x] Add “matching” explanation (fit by style/interests).

### Done when
- Page builds trust through people without centering one individual.

## 6. Contact Page
- [x] Add simple contact options (email + optional light inquiry form).
- [x] Keep copy low-pressure and premium.
- [x] Add expected response time and timezone clarity.

### Done when
- Interested students can take a next step without funnel pressure.

## 7. Content Quality Pass
- [x] Remove sales-heavy wording.
- [x] Replace vague claims with concrete explanations.
- [x] Ensure all copy supports fluency/confidence outcomes.
- [x] Check consistency of tone across pages.

### Done when
- Content reads as credible school communication, not marketing hype.

## 8. Responsive + Accessibility Pass
- [ ] Test mobile, tablet, desktop layouts.
- [x] Ensure keyboard navigability.
- [x] Ensure color contrast and semantic headings.
- [x] Add alt text and visible focus states.

### Done when
- Pages are usable and polished on common viewport sizes.

## 9. Technical Quality Pass
- [x] Run lint, typecheck, build.
- [x] Optimize images/assets.
- [x] Add basic SEO metadata per page (title/description).
- [x] Create custom 404 page.

### Done when
- Production build succeeds with no critical warnings.

## 10. Launch-Ready Packaging
- [x] Update `README.md` with setup, scripts, and structure.
- [x] Add `CONTENT_GUIDE.md` for easy future copy updates.
- [x] Add `DEPLOYMENT.md` for chosen platform (Vercel/Netlify).
- [x] Final visual/content review against `PROJECT_BRIEF.md`.

### Done when
- Another person can run, edit, and deploy without guessing.

---

## Suggested Codex Prompts (Run in order)
1. `Scaffold this repo as a Next.js + TypeScript + Tailwind project and keep all existing markdown files.`
2. `Implement the full page structure (Home, Teaching Method, Teachers, Contact) with shared layout and navigation.`
3. `Create a premium academic visual system using CSS variables and apply it consistently across pages.`
4. `Write production-ready copy for each section based strictly on PROJECT_BRIEF.md tone and goals.`
5. `Add responsive and accessibility improvements, then run lint/typecheck/build and fix all issues.`
6. `Create CONTENT_GUIDE.md and DEPLOYMENT.md, then summarize final file structure.`

## Definition of Done (MVP)
- [x] Website clearly communicates who it is for, why it is different, and why it is premium.
- [x] Teaching method is understandable at a glance and in depth.
- [x] Design is elegant, calm, and professional.
- [x] Content is easy to edit as the concept evolves.
