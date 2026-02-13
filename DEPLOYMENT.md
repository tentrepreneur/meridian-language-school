# DEPLOYMENT (Vercel)

## Prerequisites
- Node.js 20+
- npm 10+
- A Vercel account
- Repo pushed to GitHub/GitLab/Bitbucket

## Local Validation
Run before every deploy:

```bash
npm run lint
npm run typecheck
npm run build
```

## Deploy via Vercel Dashboard
1. Import the repository in Vercel.
2. Framework preset: `Next.js` (auto-detected).
3. Build command: `npm run build`.
4. Output setting: default for Next.js.
5. Deploy.

## Environment Variables
Current MVP has no required runtime secrets.
If you later connect form delivery/email:
- Add the required variables in Vercel Project Settings.
- Mirror values in local `.env.local` for testing.

## Post-Deploy Checks
After deployment:
- Verify main routes:
- `/`
- `/teaching-method`
- `/teachers`
- `/contact`
- Check logo rendering in header/footer.
- Check mobile navigation and CTA visibility.
- Run Lighthouse basic pass (performance/accessibility).

## Domain + Branding
When final brand assets are ready:
- Add custom domain in Vercel.
- Confirm favicon and social preview assets.
- Update contact email/domain references in `src/content/site.ts`.
